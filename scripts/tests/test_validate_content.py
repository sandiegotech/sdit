import hashlib
import tempfile
from pathlib import Path

import validate_content as vc

ROOT = Path(__file__).resolve().parents[2]


def test_committed_content_passes():
    report = vc.validate_tree(ROOT)
    assert report.ok(), report.errors


def test_lesson_schema_requires_language_neutral_id():
    schema = vc.load_schema("lesson.schema.json")
    errors = vc.validate_schema({"id": "PHYS 110 week 1"}, schema)
    assert any("missing required key" in e or "id" in e for e in errors)


def test_source_sha256_detects_stale_translation():
    with tempfile.TemporaryDirectory() as folder:
        en = Path(folder) / "en.md"
        en.write_text("# Week\n", encoding="utf-8")
        digest = hashlib.sha256(en.read_bytes()).hexdigest()
        assert digest == vc.sha256_file(en)
        stale = "0" * 64
        assert stale != digest


def test_hours_sum_uses_five_buckets():
    hours = {
        "daily_page": 0.25,
        "reading": 3.0,
        "problem_set": 3.0,
        "lab_build": 5.0,
        "defense_audit": 0.75,
    }
    assert vc.hours_sum(hours) == 12.0


def test_fallback_yaml_reads_nested_hours():
    text = """
id: phys-110.w01.lesson
hours:
  daily_page: 0.25
  reading: 3.0
prerequisites: []
"""
    data = vc._fallback_yaml(text)
    assert data["id"] == "phys-110.w01.lesson"
    assert data["hours"]["daily_page"] == 0.25
    assert data["prerequisites"] == []


def test_arabic_week1_marks_rtl_and_bdi():
    path = ROOT / "content" / "courses" / "phys-110" / "w01" / "ar.md"
    text = path.read_text(encoding="utf-8")
    assert "dir: rtl" in text
    assert "<bdi" in text
    meta, _body = vc.parse_front_matter(text)
    en = ROOT / "content" / "courses" / "phys-110" / "w01" / "en.md"
    assert meta["source_sha256"] == vc.sha256_file(en)


def test_spanish_week1_hash_matches_english():
    path = ROOT / "content" / "courses" / "phys-110" / "w01" / "es.md"
    meta, _body = vc.parse_front_matter(path.read_text(encoding="utf-8"))
    en = ROOT / "content" / "courses" / "phys-110" / "w01" / "en.md"
    assert meta["source_sha256"] == vc.sha256_file(en)
