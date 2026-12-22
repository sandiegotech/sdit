#!/usr/bin/env python3
"""validate_content.py — check the Markdown + YAML content tree.

Zero required third-party packages beyond the standard library. If PyYAML is
installed, it is used to parse YAML. Otherwise a small fallback parser accepts
the subset this tree writes: mappings, lists, strings, numbers, and booleans.

    python3 scripts/validate_content.py
"""
from __future__ import annotations

import hashlib
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CONTENT = ROOT / "content"
SCHEMA_DIR = CONTENT / "schema"

TODO_RE = re.compile(r"\b(" + "TO" + "DO|" + "FIX" + "ME)\\b")
DEAD_CODE_RE = re.compile(
    r"^\s*#\s*(def |class |import |from |return |if |for |while |print\()",
    re.M,
)
SHA_RE = re.compile(r"^[a-f0-9]{64}$")
CORE_GLOSSARY_IDS = (
    "physics",
    "measurement",
    "distance",
    "displacement",
    "position",
    "velocity",
    "acceleration",
    "force",
    "mass",
    "inertia",
    "work",
    "energy",
    "momentum",
    "frequency",
    "wavelength",
)
FRONT_MATTER_RE = re.compile(r"\A---\n(.*?)\n---\n", re.S)


def sha256_file(path: Path) -> str:
    return hashlib.sha256(path.read_bytes()).hexdigest()


def load_yaml(text: str):
    try:
        import yaml  # type: ignore
    except ImportError:
        return _fallback_yaml(text)
    data = yaml.safe_load(text)
    return data


def _fallback_yaml(text: str):
    """Parse a conservative YAML subset used by this content tree."""
    lines = []
    for raw in text.splitlines():
        if not raw.strip() or raw.lstrip().startswith("#"):
            continue
        lines.append(raw.rstrip())
    value, index = _parse_block(lines, 0, 0)
    if index != len(lines):
        raise ValueError("fallback YAML parser could not consume the file")
    return value


def _indent(line: str) -> int:
    return len(line) - len(line.lstrip(" "))


def _parse_block(lines: list[str], index: int, indent: int):
    if index >= len(lines):
        return None, index
    if lines[index].lstrip().startswith("- "):
        return _parse_list(lines, index, indent)
    return _parse_map(lines, index, indent)


def _parse_map(lines: list[str], index: int, indent: int):
    mapping = {}
    while index < len(lines):
        line = lines[index]
        current = _indent(line)
        if current < indent:
            break
        if current > indent:
            raise ValueError(f"unexpected indent: {line}")
        stripped = line.strip()
        if stripped.startswith("- "):
            break
        if ":" not in stripped:
            raise ValueError(f"expected key: {line}")
        key, rest = stripped.split(":", 1)
        key = key.strip()
        rest = rest.strip()
        index += 1
        if rest in (">", "|"):
            chunks = []
            while index < len(lines) and _indent(lines[index]) > indent:
                chunks.append(lines[index].strip())
                index += 1
            mapping[key] = " ".join(chunks) if rest == ">" else "\n".join(chunks)
        elif rest == "":
            if index < len(lines) and _indent(lines[index]) > indent:
                child, index = _parse_block(lines, index, _indent(lines[index]))
                mapping[key] = child
            else:
                mapping[key] = None
        else:
            mapping[key] = _parse_scalar(rest)
    return mapping, index


def _parse_list(lines: list[str], index: int, indent: int):
    items = []
    while index < len(lines):
        line = lines[index]
        current = _indent(line)
        if current < indent:
            break
        stripped = line.strip()
        if not stripped.startswith("- "):
            break
        rest = stripped[2:].strip()
        index += 1
        if rest == "":
            child, index = _parse_block(lines, index, indent + 2)
            items.append(child)
        elif ":" in rest and not rest.startswith("{") and not rest.startswith("["):
            key, value = rest.split(":", 1)
            item = {key.strip(): _parse_scalar(value.strip()) if value.strip() else None}
            while index < len(lines) and _indent(lines[index]) > indent:
                nested = lines[index].strip()
                if nested.startswith("- "):
                    break
                if ":" not in nested:
                    raise ValueError(f"expected nested key: {lines[index]}")
                nkey, nrest = nested.split(":", 1)
                index += 1
                if nrest.strip() == "":
                    child, index = _parse_block(lines, index, _indent(lines[index - 1]) + 2)
                    item[nkey.strip()] = child
                else:
                    item[nkey.strip()] = _parse_scalar(nrest.strip())
            items.append(item)
        else:
            items.append(_parse_scalar(rest))
    return items, index


def _parse_scalar(text: str):
    if text in ("[]",):
        return []
    if text in ("{}",):
        return {}
    if text.startswith("{") and text.endswith("}"):
        inner = text[1:-1].strip()
        mapping = {}
        if inner:
            for part in _split_flow(inner):
                key, value = part.split(":", 1)
                mapping[key.strip()] = _parse_scalar(value.strip())
        return mapping
    if text.startswith("[") and text.endswith("]"):
        inner = text[1:-1].strip()
        if not inner:
            return []
        return [_parse_scalar(part.strip()) for part in _split_flow(inner)]
    if (text.startswith('"') and text.endswith('"')) or (
        text.startswith("'") and text.endswith("'")
    ):
        return text[1:-1]
    if text in ("true", "True"):
        return True
    if text in ("false", "False"):
        return False
    if text in ("null", "Null", "~"):
        return None
    if re.fullmatch(r"-?\d+", text):
        return int(text)
    if re.fullmatch(r"-?\d+\.\d+", text):
        return float(text)
    return text


def _split_flow(text: str) -> list[str]:
    parts = []
    buf = []
    depth = 0
    quote = ""
    for char in text:
        if quote:
            buf.append(char)
            if char == quote:
                quote = ""
            continue
        if char in ('"', "'"):
            quote = char
            buf.append(char)
            continue
        if char in "{[":
            depth += 1
        elif char in "}]":
            depth -= 1
        if char == "," and depth == 0:
            parts.append("".join(buf).strip())
            buf = []
            continue
        buf.append(char)
    if buf:
        parts.append("".join(buf).strip())
    return parts


def load_schema(name: str) -> dict:
    return json.loads((SCHEMA_DIR / name).read_text(encoding="utf-8"))


def validate_schema(instance, schema: dict, path: str = "$") -> list[str]:
    errors: list[str] = []
    expected = schema.get("type")
    if expected:
        if not _matches_type(instance, expected):
            errors.append(f"{path}: expected {expected}, got {type(instance).__name__}")
            return errors
    if "const" in schema and instance != schema["const"]:
        errors.append(f"{path}: expected const {schema['const']!r}")
    if "enum" in schema and instance not in schema["enum"]:
        errors.append(f"{path}: {instance!r} is not in {schema['enum']}")
    if isinstance(instance, str):
        if "minLength" in schema and len(instance) < schema["minLength"]:
            errors.append(f"{path}: shorter than minLength {schema['minLength']}")
        if "pattern" in schema and not re.search(schema["pattern"], instance):
            errors.append(f"{path}: does not match {schema['pattern']}")
    if isinstance(instance, (int, float)) and not isinstance(instance, bool):
        if "minimum" in schema and instance < schema["minimum"]:
            errors.append(f"{path}: {instance} < minimum {schema['minimum']}")
        if "maximum" in schema and instance > schema["maximum"]:
            errors.append(f"{path}: {instance} > maximum {schema['maximum']}")
    if isinstance(instance, list):
        if "minItems" in schema and len(instance) < schema["minItems"]:
            errors.append(f"{path}: fewer than {schema['minItems']} items")
        if "maxItems" in schema and len(instance) > schema["maxItems"]:
            errors.append(f"{path}: more than {schema['maxItems']} items")
        if schema.get("uniqueItems") and len(instance) != len(set(map(_freeze, instance))):
            errors.append(f"{path}: items are not unique")
        item_schema = schema.get("items")
        if isinstance(item_schema, dict):
            for i, item in enumerate(instance):
                errors.extend(validate_schema(item, item_schema, f"{path}[{i}]"))
    if isinstance(instance, dict):
        required = schema.get("required", [])
        for key in required:
            if key not in instance:
                errors.append(f"{path}: missing required key {key}")
        properties = schema.get("properties", {})
        additional = schema.get("additionalProperties", True)
        for key, value in instance.items():
            if key in properties:
                errors.extend(validate_schema(value, properties[key], f"{path}.{key}"))
            elif additional is False:
                errors.append(f"{path}: unexpected key {key}")
    return errors


def _matches_type(instance, expected: str) -> bool:
    if expected == "object":
        return isinstance(instance, dict)
    if expected == "array":
        return isinstance(instance, list)
    if expected == "string":
        return isinstance(instance, str)
    if expected == "integer":
        return isinstance(instance, int) and not isinstance(instance, bool)
    if expected == "number":
        return isinstance(instance, (int, float)) and not isinstance(instance, bool)
    if expected == "boolean":
        return isinstance(instance, bool)
    return True


def _freeze(value):
    if isinstance(value, dict):
        return tuple(sorted((k, _freeze(v)) for k, v in value.items()))
    if isinstance(value, list):
        return tuple(_freeze(v) for v in value)
    return value


def parse_front_matter(text: str) -> tuple[dict, str]:
    match = FRONT_MATTER_RE.match(text)
    if not match:
        return {}, text
    meta = load_yaml(match.group(1)) or {}
    if not isinstance(meta, dict):
        raise ValueError("front matter is not a mapping")
    return meta, text[match.end() :]


def hours_sum(hours: dict) -> float:
    keys = ("daily_page", "reading", "problem_set", "lab_build", "defense_audit")
    return float(sum(float(hours[k]) for k in keys))


class Report:
    def __init__(self) -> None:
        self.errors: list[str] = []

    def fail(self, message: str) -> None:
        self.errors.append(message)

    def ok(self) -> bool:
        return not self.errors


def check_clean_text(path: Path, report: Report) -> None:
    text = path.read_text(encoding="utf-8")
    if TODO_RE.search(text):
        report.fail(f"{path.relative_to(ROOT)}: contains a forbidden marker")
    if path.suffix == ".py" and DEAD_CODE_RE.search(text):
        report.fail(f"{path.relative_to(ROOT)}: commented-out dead code")


def validate_tree(root: Path = ROOT) -> Report:
    report = Report()
    content = root / "content"
    lesson_schema = json.loads((content / "schema" / "lesson.schema.json").read_text(encoding="utf-8"))
    course_schema = json.loads((content / "schema" / "course.schema.json").read_text(encoding="utf-8"))
    program_schema = json.loads((content / "schema" / "program.schema.json").read_text(encoding="utf-8"))

    new_files = []
    for folder in (content, root / "docs"):
        if folder.exists():
            new_files.extend(p for p in folder.rglob("*") if p.is_file())
    validator = root / "scripts" / "validate_content.py"
    test_file = root / "scripts" / "tests" / "test_validate_content.py"
    for extra in (validator, test_file):
        if extra.exists():
            new_files.append(extra)
    for path in new_files:
        if path.suffix.lower() in {".md", ".yaml", ".yml", ".json", ".py"}:
            check_clean_text(path, report)

    courses_dir = content / "courses"
    if courses_dir.exists():
        for course_yaml in sorted(courses_dir.glob("*/course.yaml")):
            _check_course(course_yaml, course_schema, lesson_schema, report)

    programs_dir = content / "programs"
    if programs_dir.exists():
        for program in sorted(programs_dir.glob("*.yaml")):
            data = _load_yaml_file(program, report)
            if data is None:
                continue
            for error in validate_schema(data, program_schema, program.name):
                report.fail(f"{program.relative_to(root)}: {error}")

    _check_i18n(content, report)
    _check_glossary(content, report)
    return report


def _load_yaml_file(path: Path, report: Report):
    try:
        data = load_yaml(path.read_text(encoding="utf-8"))
    except Exception as exc:  # noqa: BLE001 — validator reports parse failures
        report.fail(f"{path.relative_to(ROOT)}: YAML parse error: {exc}")
        return None
    if not isinstance(data, dict):
        report.fail(f"{path.relative_to(ROOT)}: YAML root must be a mapping")
        return None
    return data


def _check_course(course_yaml: Path, course_schema: dict, lesson_schema: dict, report: Report) -> None:
    data = _load_yaml_file(course_yaml, report)
    if data is None:
        return
    rel = course_yaml.relative_to(ROOT)
    for error in validate_schema(data, course_schema, course_yaml.name):
        report.fail(f"{rel}: {error}")
    hours = data.get("hours_per_week") or {}
    try:
        total = float(hours.get("instruction", 0)) + float(hours.get("studio_or_lab", 0)) + float(
            hours.get("independent", 0)
        )
        if abs(total - float(hours.get("total", -1))) > 1e-9:
            report.fail(f"{rel}: hours_per_week parts do not sum to total")
        units = int(data.get("units", 0))
        if abs(float(hours.get("total", 0)) - units * 3) > 1e-9:
            report.fail(f"{rel}: weekly hours must equal units × 3")
    except (TypeError, ValueError):
        report.fail(f"{rel}: hours_per_week is not numeric")

    course_dir = course_yaml.parent
    modules = data.get("modules") or []
    weeks = [m.get("week") for m in modules if isinstance(m, dict)]
    if weeks != list(range(1, 16)):
        report.fail(f"{rel}: modules must list weeks 1 through 15 in order")

    for module in modules:
        if not isinstance(module, dict):
            continue
        week = int(module.get("week", 0))
        status = module.get("status")
        week_dir = course_dir / f"w{week:02d}"
        if status == "complete":
            lesson_path = week_dir / "lesson.yaml"
            en_path = week_dir / "en.md"
            if not lesson_path.exists() or not en_path.exists():
                report.fail(f"{rel}: week {week} is complete but lesson.yaml or en.md is missing")
                continue
            _check_lesson(lesson_path, en_path, lesson_schema, data, report)


def _check_lesson(lesson_path: Path, en_path: Path, lesson_schema: dict, course: dict, report: Report) -> None:
    data = _load_yaml_file(lesson_path, report)
    if data is None:
        return
    rel = lesson_path.relative_to(ROOT)
    for error in validate_schema(data, lesson_schema, lesson_path.name):
        report.fail(f"{rel}: {error}")
    digest = sha256_file(en_path)
    translation = data.get("translation") or {}
    if translation.get("source_sha256") != digest:
        report.fail(f"{rel}: translation.source_sha256 does not match {en_path.name}")
    hours = data.get("hours") or {}
    try:
        week_total = hours_sum(hours)
        expected = float((course.get("hours_per_week") or {}).get("total", 0))
        if abs(week_total - expected) > 1e-9:
            report.fail(f"{rel}: lesson hours sum to {week_total}, expected {expected}")
    except (KeyError, TypeError, ValueError):
        report.fail(f"{rel}: hours breakdown is incomplete")

    week_dir = lesson_path.parent
    for locale in ("es", "ar"):
        translated = week_dir / f"{locale}.md"
        if not translated.exists():
            continue
        try:
            meta, _body = parse_front_matter(translated.read_text(encoding="utf-8"))
        except Exception as exc:  # noqa: BLE001
            report.fail(f"{translated.relative_to(ROOT)}: {exc}")
            continue
        claimed = str(meta.get("source_sha256", ""))
        if not SHA_RE.match(claimed):
            report.fail(f"{translated.relative_to(ROOT)}: missing source_sha256")
        elif claimed != digest:
            report.fail(
                f"{translated.relative_to(ROOT)}: source_sha256 is stale relative to en.md"
            )
        if locale == "ar":
            body = translated.read_text(encoding="utf-8")
            if 'dir="rtl"' not in body and "dir: rtl" not in body:
                report.fail(f"{translated.relative_to(ROOT)}: Arabic file must mark RTL")
            if "<bdi" not in body:
                report.fail(f"{translated.relative_to(ROOT)}: Arabic file must isolate LTR math or code with <bdi>")


def _check_i18n(content: Path, report: Report) -> None:
    folder = content / "i18n"
    for locale in ("en", "es", "ar"):
        path = folder / f"{locale}.yaml"
        if not path.exists():
            report.fail(f"content/i18n/{locale}.yaml is missing")
            continue
        data = _load_yaml_file(path, report)
        if data is None:
            continue
        if data.get("locale") != locale:
            report.fail(f"{path.relative_to(ROOT)}: locale must be {locale}")
        if locale == "ar" and data.get("dir") != "rtl":
            report.fail(f"{path.relative_to(ROOT)}: Arabic UI labels must set dir: rtl")
        labels = data.get("labels")
        if not isinstance(labels, dict) or not labels:
            report.fail(f"{path.relative_to(ROOT)}: labels mapping is required")


def _check_glossary(content: Path, report: Report) -> None:
    folder = content / "glossary"
    for locale in ("es", "ar"):
        path = folder / f"{locale}.yaml"
        if not path.exists():
            report.fail(f"content/glossary/{locale}.yaml is missing")
            continue
        data = _load_yaml_file(path, report)
        if data is None:
            continue
        terms = data.get("terms")
        if not isinstance(terms, list):
            report.fail(f"{path.relative_to(ROOT)}: terms must be a list")
            continue
        ids = {term.get("id") for term in terms if isinstance(term, dict)}
        missing = [term_id for term_id in CORE_GLOSSARY_IDS if term_id not in ids]
        if missing:
            report.fail(f"{path.relative_to(ROOT)}: missing core terms {', '.join(missing)}")
        for term in terms:
            if not isinstance(term, dict):
                report.fail(f"{path.relative_to(ROOT)}: term is not a mapping")
                continue
            if term.get("dir") != "ltr":
                report.fail(f"{path.relative_to(ROOT)}: SI symbols must be marked LTR ({term.get('id')})")


def main() -> int:
    report = validate_tree(ROOT)
    if report.ok():
        print("content: ok")
        return 0
    print("content: failed")
    for error in report.errors:
        print(f"  - {error}")
    return 1


if __name__ == "__main__":
    raise SystemExit(main())
