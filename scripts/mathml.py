#!/usr/bin/env python3
"""LaTeX to MathML, at build time, for the math a day is allowed to use.

A day writes math as `$...$` in a sentence and `$$...$$` on a line of its own
(AUTHORING.md). The build turns each into MathML, which browsers draw without
a script or a font download. The supported LaTeX is deliberately small: what
the days use. Anything else raises MathError, and the validator reports it, so
no day publishes with raw LaTeX on the page. A new command is a line in one of
the tables below.

    convert(r"\\frac{1}{2}mv^2")          -> '<math>...</math>'
    render(markdown_text)                 -> (text with placeholders, {placeholder: mathml})
    check(markdown_text)                  -> list of problems (empty when fine)

A dollar sign that is money is written `\\$`.
"""
from __future__ import annotations

import html
import re


class MathError(ValueError):
    pass


# Lowercase Greek is a variable (italic); capitals are upright, as in print.
GREEK = {
    "alpha": "α", "beta": "β", "gamma": "γ", "delta": "δ", "epsilon": "ε",
    "theta": "θ", "lambda": "λ", "mu": "μ", "pi": "π", "rho": "ρ",
    "sigma": "σ", "tau": "τ", "phi": "φ", "omega": "ω",
}
GREEK_UPPER = {"Delta": "Δ", "Sigma": "Σ", "Omega": "Ω", "Theta": "Θ", "Pi": "Π"}
FUNCTIONS = {"sin", "cos", "tan", "ln", "log", "exp", "lim", "max", "min"}
OPERATORS = {
    "times": "×", "cdot": "⋅", "div": "÷", "pm": "±", "approx": "≈",
    "ne": "≠", "neq": "≠", "le": "≤", "leq": "≤", "ge": "≥", "geq": "≥",
    "to": "→", "therefore": "∴", "propto": "∝",
}
BIG_OPERATORS = {"sum": "∑", "int": "∫"}
IDENTIFIERS = {"infty": ("mn", "∞")}
SPACES = {",": "0.167em", ":": "0.222em", ";": "0.278em", "quad": "1em", "qquad": "2em"}
FRACTIONS = {"frac", "tfrac", "dfrac"}
PLAIN_OPERATORS = "=+-/()[]<>,.:|!"
PREFIX_AFTER = "=+-/([<>,×⋅÷±≈≠≤≥→∴∝"

_NUMBER = re.compile(r"\d+(?:\{,\}\d{3})*(?:\.\d+)?|\.\d+")
_COMMAND = re.compile(r"\\([A-Za-z]+|.)")


def _tag(name: str, inner: str, attrs: str = "") -> str:
    return f"<{name}{attrs}>{inner}</{name}>"


class _Parser:
    def __init__(self, tex: str):
        self.s = tex
        self.i = 0

    def error(self, msg: str) -> MathError:
        return MathError(f"{msg} in `{self.s}`")

    def skip_space(self) -> None:
        while self.i < len(self.s) and self.s[self.i].isspace():
            self.i += 1

    def row(self, until: str | None = None) -> str:
        """A run of items up to `until` (a closing brace) or the end."""
        out: list[str] = []
        last = ""            # the last operator character written, or "" after an operand
        first = True
        while True:
            self.skip_space()
            if self.i >= len(self.s):
                if until:
                    raise self.error("a `{` is never closed")
                break
            if self.s[self.i] == "}":
                if not until:
                    raise self.error("a `}` closes nothing")
                self.i += 1
                break
            piece, op = self.item(prefix=first or (last != "" and last in PREFIX_AFTER))
            out.append(piece)
            last, first = op, False
        return "".join(out)

    def group_or_atom(self) -> str:
        """The argument of a command or a script: `{...}` or one item."""
        self.skip_space()
        if self.i >= len(self.s):
            raise self.error("something is missing at the end")
        if self.s[self.i] == "{":
            self.i += 1
            return _tag("mrow", self.row(until="}"))
        piece, _ = self.atom(prefix=True)
        return piece

    def item(self, prefix: bool) -> tuple[str, str]:
        """One atom with any scripts. Returns (mathml, operator character or "")."""
        base, op = self.atom(prefix)
        sub = sup = None
        while self.i < len(self.s) and self.s[self.i] in "^_'":
            c = self.s[self.i]
            self.i += 1
            if c == "'":
                if sup is not None:
                    raise self.error("two superscripts on one thing")
                sup = "<mo>′</mo>"
            elif c == "^":
                if sup is not None:
                    raise self.error("two superscripts on one thing")
                sup = self.group_or_atom()
            else:
                if sub is not None:
                    raise self.error("two subscripts on one thing")
                sub = self.group_or_atom()
        function = base.startswith("<mi data-fn>")
        big = base.startswith("<mo data-big>")
        base = base.replace(" data-fn", "").replace(" data-big", "")
        if sub is not None and sup is not None:
            base = _tag("munderover" if big else "msubsup", base + sub + sup)
        elif sup is not None:
            base = _tag("mover" if big else "msup", base + sup)
        elif sub is not None:
            base = _tag("munder" if big else "msub", base + sub)
        if sub is not None or sup is not None:
            op = "" if not big else op
        if function:
            # "function application": screen readers say "sine of"; the thin
            # space keeps sin θ from reading as one word.
            self.skip_space()
            base += "<mo>&#x2061;</mo>"
            if not self.s.startswith("(", self.i):
                base += '<mspace width="0.167em"/>'
        return base, op

    def atom(self, prefix: bool) -> tuple[str, str]:
        s, i = self.s, self.i
        c = s[i]
        m = _NUMBER.match(s, i)
        if m:
            self.i = m.end()
            return _tag("mn", m.group(0).replace("{,}", ",")), ""
        if c.isalpha():
            self.i += 1
            return _tag("mi", html.escape(c)), ""
        if c == "{":
            self.i += 1
            return _tag("mrow", self.row(until="}")), ""
        if c in PLAIN_OPERATORS:
            self.i += 1
            if c == "-":
                return ('<mo form="prefix">−</mo>' if prefix else "<mo>−</mo>"), "-"
            if c == "+" and prefix:
                return '<mo form="prefix">+</mo>', "+"
            return _tag("mo", html.escape(c)), ("" if c in ")]!" else c)
        if c == "\\":
            m = _COMMAND.match(s, i)
            if not m:
                raise self.error("a lone backslash")
            name = m.group(1)
            self.i = m.end()
            return self.command(name)
        raise self.error(f"`{c}` is not math this site can set")

    def command(self, name: str) -> tuple[str, str]:
        if name in GREEK:
            return _tag("mi", GREEK[name]), ""
        if name in GREEK_UPPER:
            return _tag("mi", GREEK_UPPER[name], ' mathvariant="normal"'), ""
        if name in FUNCTIONS:
            return f"<mi data-fn>{name}</mi>", ""
        if name in OPERATORS:
            return _tag("mo", OPERATORS[name]), OPERATORS[name]
        if name in BIG_OPERATORS:
            return f"<mo data-big>{BIG_OPERATORS[name]}</mo>", BIG_OPERATORS[name]
        if name in IDENTIFIERS:
            tag, char = IDENTIFIERS[name]
            return _tag(tag, char), ""
        if name in SPACES:
            return f'<mspace width="{SPACES[name]}"/>', ""
        if name in FRACTIONS:
            top = self.group_or_atom()
            bottom = self.group_or_atom()
            return _tag("mfrac", top + bottom), ""
        if name == "sqrt":
            self.skip_space()
            if self.s.startswith("[", self.i):
                raise self.error("`\\sqrt[n]` is not supported; only square roots")
            return _tag("msqrt", self.group_or_atom()), ""
        if name == "text":
            self.skip_space()
            end = self.s.find("}", self.i)
            if not self.s.startswith("{", self.i) or end == -1:
                raise self.error("`\\text` needs `{words}`")
            words = self.s[self.i + 1:end]
            self.i = end + 1
            return _tag("mtext", html.escape(words)), ""
        if name in ("left", "right"):
            self.skip_space()
            if self.i < len(self.s) and self.s[self.i] in "()[]|":
                c = self.s[self.i]
                self.i += 1
                return _tag("mo", c), ("" if c in ")]" else c)
            raise self.error(f"`\\{name}` needs a bracket after it")
        raise self.error(f"`\\{name}` is not supported (see scripts/mathml.py)")


def convert(tex: str, display: bool = False) -> str:
    """One expression, without its dollar signs, as a MathML element."""
    tex = tex.strip()
    if not tex:
        raise MathError("empty math")
    body = _Parser(tex).row()
    return f'<math display="block"><mrow>{body}</mrow></math>' if display else f"<math><mrow>{body}</mrow></math>"


# Code is left alone; `\$` is a dollar sign; `$$...$$` is a display equation;
# `$...$` is inline when it opens against a character, closes against one, and
# is not followed by a digit (so "$5 to $10" stays money even unescaped).
_SPANS = re.compile(
    r"(?P<code>^(?P<fence>```|~~~).*?^(?P=fence)[^\n]*$|`[^`\n]+`)"
    r"|(?P<escaped>\\\$)"
    r"|\$\$(?P<display>[^$]+?)\$\$"
    r"|\$(?=\S)(?P<inline>[^$\n]+?)(?<=\S)\$(?!\d)",
    flags=re.M | re.S,
)
_TOKEN = "SDITMATH{:04d}X"


def _walk(text: str):
    """Yield (match, kind, mathml or None, error or None) for each span."""
    for m in _SPANS.finditer(text):
        if m.group("code"):
            yield m, "code", None, None
        elif m.group("escaped"):
            yield m, "escaped", None, None
        else:
            display = m.group("display") is not None
            tex = m.group("display") if display else m.group("inline")
            try:
                yield m, "math", convert(tex, display), None
            except MathError as e:
                yield m, "math", None, str(e)


def render(text: str) -> tuple[str, dict[str, str]]:
    """Swap each math span for a placeholder that survives Markdown untouched.
    Returns the text and the placeholder-to-MathML map for `restore`."""
    out: list[str] = []
    found: dict[str, str] = {}
    at = 0
    for m, kind, mathml, error in _walk(text):
        if kind == "code":
            continue
        out.append(text[at:m.start()])
        at = m.end()
        if kind == "escaped":
            out.append("&#36;")
            continue
        if error:
            raise MathError(error)
        token = _TOKEN.format(len(found))
        found[token] = mathml
        out.append(token)
    out.append(text[at:])
    return "".join(out), found


def restore(page: str, found: dict[str, str]) -> str:
    for token, mathml in found.items():
        page = page.replace(token, mathml)
    return page


def check(text: str) -> list[str]:
    """Problems with the math in one Markdown file: an expression the site
    cannot set, or a `$` that is neither math nor written `\\$`."""
    problems: list[str] = []
    rest: list[str] = []
    at = 0
    for m, kind, _mathml, error in _walk(text):
        rest.append(text[at:m.start()])
        at = m.end()
        if error:
            problems.append(f"has math the site cannot set: {error}")
    rest.append(text[at:])
    for line in "".join(rest).splitlines():
        if "$" in line:
            problems.append(f"has a `$` that is neither math nor written `\\$`: {line.strip()[:70]!r}")
    return problems
