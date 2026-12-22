import site_polish


SAMPLE = """<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Day 01 — SDIT</title>
  <link rel="stylesheet" href="../../assets/site.css" />
</head>
<body>
  <main>
    <h1>Day 01</h1>
    <div class="lesson-embed"><iframe src="https://www.youtube-nocookie.com/embed/qybUFnY7Y8w" title="OK Go — This Too Shall Pass (Rube Goldberg Machine)" allowfullscreen loading="lazy"></iframe></div>
  </main>
</body>
</html>
"""


def test_polish_adds_print_stylesheet_and_handler():
    out = site_polish.polish(SAMPLE)
    assert 'href="/assets/print.css' in out or "assets/print.css" in out
    assert 'media="print"' in out
    assert "assets/js/print.js" in out


def test_polish_adds_iframe_print_fallback_once():
    once = site_polish.polish(SAMPLE)
    twice = site_polish.polish(once)
    assert once.count("print-embed-fallback") == 1
    assert twice.count("print-embed-fallback") == 1
    assert "OK Go — This Too Shall Pass (Rube Goldberg Machine)" in once
    assert "https://www.youtube.com/watch?v=qybUFnY7Y8w" in once


def test_printable_youtube_url():
    assert site_polish.printable_media_url(
        "https://www.youtube-nocookie.com/embed/qybUFnY7Y8w"
    ) == "https://www.youtube.com/watch?v=qybUFnY7Y8w"
