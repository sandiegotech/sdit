import mathml


def _raises(tex):
    try:
        mathml.convert(tex)
    except mathml.MathError as e:
        return str(e)
    raise AssertionError(f"{tex!r} should not convert")


def test_letters_numbers_and_operators():
    assert mathml.convert("F = ma") == "<math><mrow><mi>F</mi><mo>=</mo><mi>m</mi><mi>a</mi></mrow></math>"
    assert "<mn>1.7</mn>" in mathml.convert("s = 1.7 / x")


def test_thousands_comma_stays_in_the_number():
    assert "<mn>10,201</mn>" in mathml.convert(r"101 \times 101 = 10{,}201")


def test_superscript_and_subscript():
    assert mathml.convert("t^2") == "<math><mrow><msup><mi>t</mi><mn>2</mn></msup></mrow></math>"
    assert "<msub><mi>v</mi><mn>0</mn></msub>" in mathml.convert("v_0")
    assert "<msubsup><mi>x</mi><mi>i</mi><mn>2</mn></msubsup>" in mathml.convert("x_i^2")
    assert "<msup><mi>e</mi><mrow>" in mathml.convert("e^{kt}")


def test_fraction_and_root():
    assert "<mfrac><mrow><mi>d</mi><mi>g</mi></mrow><mrow><mi>d</mi><mi>p</mi></mrow></mfrac>" in mathml.convert(r"\frac{dg}{dp}")
    assert "<mfrac><mrow><mn>1</mn></mrow><mrow><mn>2</mn></mrow></mfrac>" in mathml.convert(r"\tfrac{1}{2}")
    assert "<msqrt><mrow><mn>2</mn><mi>g</mi><mi>h</mi></mrow></msqrt>" in mathml.convert(r"\sqrt{2gh}")


def test_greek():
    assert "<mi>θ</mi>" in mathml.convert(r"\theta")
    assert '<mi mathvariant="normal">Δ</mi><mi>t</mi>' in mathml.convert(r"\Delta t")


def test_function_takes_its_power_then_its_argument():
    out = mathml.convert(r"\sin^2\theta")
    assert "<msup><mi>sin</mi><mn>2</mn></msup><mo>&#x2061;</mo>" in out
    assert "data-fn" not in out
    # no thin space before a bracket
    assert "<mo>&#x2061;</mo><mo>(</mo>" in mathml.convert(r"\cos(x)")


def test_minus_is_a_sign_after_an_operator_and_a_minus_between_terms():
    assert '<mo>=</mo><mo form="prefix">−</mo>' in mathml.convert("x = -2")
    assert "<mn>20</mn><mo>−</mo><mn>10</mn>" in mathml.convert("20 - 10t")
    assert '<mrow><mo form="prefix">−</mo>' in mathml.convert("e^{-0.69t}")


def test_sum_puts_its_limits_under_and_over():
    assert "<munderover><mo>∑</mo>" in mathml.convert(r"\sum_{i}^{n} m r^2")
    assert "data-big" not in mathml.convert(r"I = \sum m r^2")


def test_text_and_spaces():
    out = mathml.convert(r"a \quad\text{so}\quad b")
    assert '<mspace width="1em"/><mtext>so</mtext><mspace width="1em"/>' in out


def test_display():
    assert mathml.convert("x", display=True).startswith('<math display="block">')


def test_unknown_command_is_named():
    assert r"`\begin` is not supported" in _raises(r"\begin{align}")
    assert "never closed" in _raises(r"\frac{1}{2")
    assert "closes nothing" in _raises("x}")
    assert "empty" in _raises("  ")


def test_render_and_restore_round_trip():
    text, found = mathml.render("The area is $x^2$, so:\n\n$$h = \\frac{x}{50}$$\n")
    assert "$" not in text and len(found) == 2
    page = mathml.restore(text, found)
    assert "<msup><mi>x</mi><mn>2</mn></msup>" in page and '<math display="block">' in page


def test_code_and_money_are_left_alone():
    src = "Run `echo $HOME` now.\n\n```\nprice = $x$\n```\n\nIt costs \\$5 or \\$10.\n"
    text, found = mathml.render(src)
    assert found == {}
    assert "`echo $HOME`" in text and "price = $x$" in text
    assert "It costs &#36;5 or &#36;10." in text
    assert mathml.check(src) == []


def test_check_reports_bad_math_and_stray_dollars():
    assert any("cannot set" in p for p in mathml.check(r"so $\begin{x}$ holds"))
    assert any("neither math nor" in p for p in mathml.check("It costs $5 today."))
    assert mathml.check("The slope is $2t$ here.") == []
