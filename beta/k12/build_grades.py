#!/usr/bin/env python3
"""Build the K-12 grade pages from catalog.json.

The college site is static HTML. This script writes the same kind of pages
for the unlisted K-12 preview: one overview ladder and one page per year.
Run from the repository root:

    python3 beta/k12/build_grades.py
"""
from __future__ import annotations

import html
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent
CATALOG = json.loads((ROOT / "catalog.json").read_text(encoding="utf-8"))
YEARS = CATALOG["years"]
PILLARS = CATALOG["pillars"]
BANDS = {band["id"]: band for band in CATALOG["bands"]}

# Arabic concept lines for the RTL grade pages. English remains the catalog source.
CONCEPT_AR = {
    "Count a small set of household objects.": "عدّ مجموعة صغيرة من أشياء البيت.",
    "Compare longer and shorter.": "قارن بين الأطول والأقصر.",
    "Say how two objects are alike and different.": "قل كيف يتشابه شيئان وكيف يختلفان.",
    "Retell the sorting steps in order.": "أعد خطوات الترتيب بالترتيب.",
    "Follow a two-step spoken instruction.": "اتبع تعليمة منطوقة من خطوتين.",
    "Notice when a step is missing.": "لاحظ عندما تنقص خطوة.",
    "Notice push, pull, and a simple cause.": "لاحظ الدفع والسحب والسبب البسيط.",
    "Share materials and say why a rule is fair.": "شارك المواد وقل لماذا القاعدة عادلة.",
    "Group objects by one visible rule.": "اجمع الأشياء بقاعدة ظاهرة واحدة.",
    "Measure with a hand or a cup.": "قس باليد أو بالكوب.",
    "Write or say three clear sentences about the sort.": "اكتب أو قل ثلاث جمل واضحة عن الترتيب.",
    "Give a four-step instruction and repair one failed step.": "أعط تعليمة من أربع خطوات وأصلح خطوة فاشلة.",
    "Predict whether an object will roll or stay still.": "تنبّأ هل يتدحرج الشيء أم يبقى ساكناً.",
    "Listen to a partner’s rule before guessing.": "استمع إلى قاعدة الشريك قبل التخمين.",
    "Record a count in a simple table.": "سجّل العدّ في جدول بسيط.",
    "Separate a fact from a make-believe detail.": "ميّز الحقيقة من التفصيل الخيالي.",
    "Draw arrows for a short program on paper.": "ارسم أسهماً لبرنامج قصير على الورق.",
    "Test one change, such as a steeper ramp.": "اختبر تغييراً واحداً، مثل منحدر أشد.",
    "Explain why two different sorting rules can both be fair.": "اشرح لماذا يمكن أن تكون قاعدتا ترتيب مختلفتان عادلتين.",
    "Measure length in centimetres.": "قس الطول بالسنتيمتر.",
    "Explain a cause after a hands-on test.": "اشرح السبب بعد تجربة عملية.",
    "See that a device follows rules.": "لاحظ أن الجهاز يتبع قواعد.",
    "Connect a shorter vibrating length with a higher pitch.": "اربط الطول المهتز الأقصر بنغمة أعلى.",
    "Build, test, and try again after a failed sound.": "ابن واختبر وأعد المحاولة بعد صوت فاشل.",
    "Use a ratio such as half the string length.": "استخدم نسبة مثل نصف طول الوتر.",
    "Write a short cause-and-effect paragraph.": "اكتب فقرة قصيرة عن السبب والنتيجة.",
    "Recognize where a computer follows a rule.": "ميّز أين يتبع الحاسوب قاعدة.",
    "Test tension separately from length.": "اختبر الشد بمعزل عن الطول.",
    "Credit a partner’s design change.": "انسب تعديل التصميم إلى الشريك.",
    "Predict a pitch change before plucking.": "تنبّأ بتغير النغمة قبل النقر.",
    "Ask a clarifying question about the test.": "اسأل سؤالاً يوضح التجربة.",
    "Describe a loop as a repeated step.": "صف الحلقة على أنها خطوة متكررة.",
    "Explain why the box makes the band louder.": "اشرح لماذا يجعل الصندوق الشريط أعلى صوتاً.",
    "Check a surprising claim before repeating it.": "تحقق من دعوى مفاجئة قبل تكرارها.",
    "Record a small set of checkable features.": "سجّل مجموعة صغيرة من السمات القابلة للفحص.",
    "Define feature, training data, and test data.": "عرّف السمة وبيانات التدريب وبيانات الاختبار.",
    "Write a two-step decision rule.": "اكتب قاعدة قرار من خطوتين.",
    "Treat a measurement as a feature, not a guess.": "عامل القياس على أنه سمة لا تخمين.",
    "Keep test cards hidden until scoring.": "أبق بطاقات الاختبار مخفية حتى التقييم.",
    "Compute accuracy as correct labels divided by the test count.": "احسب الدقة بقسمة التسميات الصحيحة على عدد بطاقات الاختبار.",
    "Defend a rule with the cards on the table.": "دافع عن القاعدة بالبطاقات على الطاولة.",
    "Find one example that fools the rule.": "جد مثالاً واحداً يخدع القاعدة.",
    "Separate a measured feature from an opinion.": "افصل السمة المقاسة عن الرأي.",
    "Ask who is harmed by a false alarm.": "اسأل من يتضرر من إنذار كاذب.",
    "Compare two scores after changing one rule.": "قارن درجتين بعد تغيير قاعدة واحدة.",
    "Write three sentences that separate training data from test data.": "اكتب ثلاث جمل تفصل بيانات التدريب عن بيانات الاختبار.",
    "Translate the paper rule into a short if/else sketch.": "انقل قاعدة الورق إلى مخطط قصير من نوع إذا/وإلا.",
    "Keep units and counts visible in the score.": "أبق الوحدات والأعداد ظاهرة في الدرجة.",
    "Propose one fix for one-sided examples.": "اقترح إصلاحاً واحداً للأمثلة أحادية الجانب.",
    "Mark every testable number in a claim.": "علّم كل رقم قابل للاختبار في الدعوى.",
    "Separate fluent wording from evidence.": "افصل الصياغة السلسة عن الدليل.",
    "Treat an AI paragraph as an output to check.": "عامل فقرة الذكاء الاصطناعي على أنها مخرج يجب فحصه.",
    "Compute a free-fall time with SI units.": "احسب زمن السقوط الحر بوحدات النظام الدولي.",
    "Say what the claim leaves out.": "قل ما الذي تغفله الدعوى.",
    "Record five trials and compute the mean.": "سجّل خمس تجارب واحسب المتوسط.",
    "Name the measurement error in plain sentences.": "سمِّ خطأ القياس بجمل واضحة.",
    "Keep the raw times, not only the conclusion.": "احتفظ بالأزمنة الخام لا بالنتيجة وحدها.",
    "Compare a dense object with a flat sheet.": "قارن جسماً كثيفاً بورقة مسطحة.",
    "Let another reader repeat the method.": "دع قارئاً آخر يعيد الطريقة.",
    "Show the formula, the units, and the trials.": "اعرض الصيغة والوحدات والتجارب.",
    "Write a four-part audit brief.": "اكتب موجز مراجعة من أربعة أجزاء.",
    "Catch one hidden assumption in the claim.": "التقط افتراضاً خفياً واحداً في الدعوى.",
    "Compare the ideal model with the measured times.": "قارن النموذج المثالي بالأزمنة المقاسة.",
    "Give a verdict: verified, partly true, or false.": "أعط حكماً: مؤكد، أو صحيح جزئياً، أو غير صحيح.",
    "Defend a result with trials and a stated error source.": "دافع عن نتيجة بالتجارب ومصدر خطأ مذكور.",
    "Write so another reader can repeat the audit.": "اكتب بحيث يستطيع قارئ آخر إعادة المراجعة.",
    "Check a system against what it actually did.": "افحص النظام أمام ما فعله فعلاً.",
    "Use first-principles free fall before trusting a fluent paragraph.": "استخدم السقوط الحر من المبادئ الأولى قبل الوثوق بفقرة سلسة.",
    "Weigh the cost of a confident false claim.": "قدّر كلفة دعوى واثقة وغير صحيحة.",
}


def e(text: str) -> str:
    return html.escape(text, quote=True)


def year_href(slug: str, locale: str) -> str:
    base = "/beta/k12/ar/grades" if locale == "ar" else "/beta/k12/grades"
    return f"{base}/{slug}/"


GLOBE = (
    '<svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" fill="none" '
    'stroke="currentColor" stroke-width="1.2">'
    '<circle cx="8" cy="8" r="6.2"/>'
    '<path d="M1.8 8h12.4M8 1.8c1.8 1.8 2.7 3.9 2.7 6.2S9.8 12.4 8 14.2C6.2 12.4 5.3 10.3 5.3 8S6.2 3.6 8 1.8z"/>'
    "</svg>"
)
CARET = (
    '<svg viewBox="0 0 12 12" width="10" height="10" aria-hidden="true" fill="none" '
    'stroke="currentColor" stroke-width="1.4"><path d="M2.5 4.5 6 8l3.5-3.5"/></svg>'
)


def lang_menu(locale: str, en_href: str, ar_href: str) -> str:
    label = "العربية" if locale == "ar" else "EN"
    aria = "اختيار اللغة" if locale == "ar" else "Choose language"
    en_current = ' aria-current="page"' if locale == "en" else ""
    ar_current = ' aria-current="page"' if locale == "ar" else ""
    return f'''      <details class="lang-menu">
        <summary aria-label="{aria}">{GLOBE}<span>{label}</span>{CARET}</summary>
        <div class="lang-panel">
          <a href="{en_href}" lang="en"{en_current}>English</a>
          <a href="{ar_href}" lang="ar"{ar_current}>العربية</a>
        </div>
      </details>'''


def program_menu(locale: str) -> str:
    if locale == "ar":
        return f'''        <details class="program-menu">
          <summary aria-label="اختيار البرنامج"><span>معاينة الروضة–١٢</span>{CARET}</summary>
          <div class="program-panel">
            <span aria-current="page">معاينة الروضة–١٢</span>
            <a href="https://learn.sandiegotech.org/">البكالوريوس في التقنية ↗</a>
            <a href="https://sandiegotech.org/">الموقع الرئيسي — sandiegotech.org ↗</a>
          </div>
        </details>'''
    return f'''        <details class="program-menu">
          <summary aria-label="Choose program"><span>K–12 preview</span>{CARET}</summary>
          <div class="program-panel">
            <span aria-current="page">K–12 preview</span>
            <a href="https://learn.sandiegotech.org/">BA in Technology ↗</a>
            <a href="https://sandiegotech.org/">SDIT home ↗</a>
          </div>
        </details>'''


def chrome(locale: str, current: str, en_href: str, ar_href: str) -> str:
    if locale == "ar":
        nav = [
            ("/beta/k12/ar/", "نظرة عامة", "overview"),
            ("/beta/k12/ar/grades/k/", "السنوات", "grades"),
            ("/beta/k12/ar/lessons/k2-exact-instructions.html", "الدرس", "lessons"),
            ("/beta/k12/languages/", "اللغات", "languages"),
        ]
        links = "\n".join(
            f'        <a href="{href}"{" aria-current=\"page\"" if key == current else ""}>{label}</a>'
            for href, label, key in nav
        )
        return f'''  <a class="skip" href="#main">تخطي إلى المحتوى</a>
  <p class="beta-banner">نسخة تجريبية خاصة · معاينة غير مدرجة</p>
  <header class="masthead">
    <div class="masthead-inner">
      <div class="wordmark">
        <a href="/beta/k12/ar/"><img class="masthead-crest" src="/assets/brand/sdit-shield-gold.svg" alt="" width="42" height="42" /></a>
        <span><a href="/beta/k12/ar/">معهد سان دييغو للتقنية</a>
{program_menu(locale)}
        </span>
      </div>
      <nav class="toc" aria-label="معاينة العربية">
{links}
      </nav>
{lang_menu(locale, en_href, ar_href)}
    </div>
  </header>'''
    nav = [
        ("/beta/k12/", "Overview", "overview"),
        ("/beta/k12/grades/k/", "Years", "grades"),
        ("/beta/k12/lessons/", "Lessons", "lessons"),
        ("/beta/k12/schema/", "Schema", "schema"),
        ("/beta/k12/languages/", "Languages", "languages"),
    ]
    links = "\n".join(
        f'        <a href="{href}"{" aria-current=\"page\"" if key == current else ""}>{label}</a>'
        for href, label, key in nav
    )
    return f'''  <a class="skip" href="#main">Skip to content</a>
  <p class="beta-banner">Private Beta · Unlisted Preview</p>
  <header class="masthead">
    <div class="masthead-inner">
      <div class="wordmark">
        <a href="/beta/k12/"><img class="masthead-crest" src="/assets/brand/sdit-shield-gold.svg" alt="" width="42" height="42" /></a>
        <span><a href="/beta/k12/">San Diego Institute of Technology</a>
{program_menu(locale)}
        </span>
      </div>
      <nav class="toc" aria-label="K-12 beta">
{links}
      </nav>
{lang_menu(locale, en_href, ar_href)}
    </div>
  </header>'''


def footer(locale: str) -> str:
    if locale == "ar":
        return '''  <footer class="colophon">
    <p>منهج مفتوح ومجاني. ليس مدرسة. لا وحدات ولا كشوف ولا شهادات.</p>
    <p>CC BY-NC 4.0. المشاركة والترجمة غير التجاريتين مرحب بهما. الاسم والشعار والشهادات محفوظة.</p>
    <p>صفحات ثابتة بلا برامج نصية أو نماذج أو حسابات أو تتبع. رابط التخطي وإطار التركيز يدعمان لوحة المفاتيح.</p>
  </footer>'''
    return '''  <footer class="colophon">
    <p>Free open courseware. Not a K–12 school. No credit, transcripts, or diplomas.</p>
    <p>CC BY-NC 4.0. Non-commercial sharing and translation are welcome. The SDIT name, logo, and certificates are reserved.</p>
    <p>Static pages: no scripts, forms, accounts, or tracking. Keyboard skip link and visible focus.</p>
  </footer>'''


def page(locale: str, title: str, description: str, current: str, en_href: str, ar_href: str, body: str) -> str:
    direction = "rtl" if locale == "ar" else "ltr"
    return f'''<!doctype html>
<html lang="{locale}" dir="{direction}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="robots" content="noindex, nofollow" />
  <meta name="description" content="{e(description)}" />
  <title>{e(title)}</title>
  <link rel="stylesheet" href="/beta/k12/k12.css" />
</head>
<body>
{chrome(locale, current, en_href, ar_href)}
  <main id="main">
{body}
  </main>
{footer(locale)}
</body>
</html>
'''


def status_label(year: dict, locale: str) -> str:
    if year["status"] == "pilot":
        return "درس تجريبي متاح" if locale == "ar" else "pilot lesson live"
    return "مخطط" if locale == "ar" else "planned"


def ladder(locale: str) -> str:
    parts = []
    if locale == "ar":
        parts.append('    <h2 id="journey">الرحلة من الروضة إلى السنة الأخيرة</h2>')
        parts.append("    <p>ثلاث مراحل مدرسية، ثم جسر غير رسمي إلى السنة الأولى من بكالوريوس التقنية. لا وحدات ولا قبول مضمون.</p>")
    else:
        parts.append('    <h2 id="journey">Kindergarten through Senior Year</h2>')
        parts.append("    <p>Three school bands, then an informal bridge into Year 1 of the BA in Technology. The bridge promises no credit and no admission.</p>")
    for band_id in ("elementary", "middle", "high"):
        band = BANDS[band_id]
        parts.append(f'    <h3 id="{band_id}">{e(band["ar"] if locale == "ar" else band["en"])}</h3>')
        parts.append('    <div class="year-grid">')
        for year in YEARS:
            if year["band"] != band_id:
                continue
            label = year["label_ar"] if locale == "ar" else year["label_en"]
            theme = year["theme_ar"] if locale == "ar" else year["theme_en"]
            parts.append(
                f'      <a class="year-card" href="{year_href(year["slug"], locale)}">'
                f'<span class="year-kicker">{e(year["grade"])}</span>'
                f'<span class="year-title">{e(label)}</span>'
                f'<span class="year-theme">{e(theme)}</span>'
                f'<span class="year-status">{e(status_label(year, locale))}</span></a>'
            )
        parts.append("    </div>")
    bridge_href = "/beta/k12/ar/bridge/" if locale == "ar" else "/beta/k12/bridge/"
    if locale == "ar":
        parts.append(
            f'    <a class="bridge-card" href="{bridge_href}"><span class="year-kicker">الجسر</span>'
            '<span class="year-title">إلى بكالوريوس التقنية</span>'
            '<span class="year-theme">بعد الصف ١٢، معاينة السنة الأولى. بلا وعد بالوحدات أو القبول.</span></a>'
        )
    else:
        parts.append(
            f'    <a class="bridge-card" href="{bridge_href}"><span class="year-kicker">Bridge</span>'
            '<span class="year-title">Bridge to BA in Technology</span>'
            '<span class="year-theme">After Grade 12, a preview of Year 1. No credit or admission promise.</span></a>'
        )
    return "\n".join(parts)


def grade_body(year: dict, locale: str, index: int) -> str:
    band = BANDS[year["band"]]
    label = year["label_ar"] if locale == "ar" else year["label_en"]
    overview = "/beta/k12/ar/" if locale == "ar" else "/beta/k12/"
    band_name = band["ar"] if locale == "ar" else band["en"]
    prev_year = YEARS[index - 1] if index else None
    next_year = YEARS[index + 1] if index + 1 < len(YEARS) else None
    if locale == "ar":
        crumb = f'<p class="crumb"><a href="{overview}">نظرة عامة</a> · <a href="{overview}#{year["band"]}">{e(band_name)}</a> · {e(label)}</p>'
    else:
        crumb = f'<p class="crumb"><a href="{overview}">K–12 Overview</a> · <a href="{overview}#{year["band"]}">{e(band_name)}</a> · {e(label)}</p>'
    concepts = []
    for pillar in PILLARS:
        subject = pillar["subject_ar"] if locale == "ar" else pillar["subject_en"]
        name = pillar["name_ar"] if locale == "ar" else pillar["name_en"]
        lines = year["concepts"][pillar["id"]]
        if locale == "ar":
            lines = [CONCEPT_AR[item] for item in lines]
        items = "".join(f"<li>{e(item)}</li>" for item in lines)
        concepts.append(f'<article class="pillar"><h3>{e(subject)}</h3><p class="meta">{e(name)}</p><ul>{items}</ul></article>')
    pilot_href = year["pilot_ar"] if locale == "ar" and year["pilot_ar"] else year["pilot_en"]
    pilot_title = year["pilot_title_ar"] if locale == "ar" else year["pilot_title_en"]
    if locale == "ar" and not year["pilot_ar"]:
        pilot = (
            f'<p><a href="{e(year["pilot_en"])}" lang="en">{e(year["pilot_title_en"])}</a></p>'
            "<p class=\"note\">الترجمة العربية الكاملة لهذا الدرس غير منشورة بعد. الصفحة الإنجليزية هي الدرس التجريبي الحي. الخانات الأخرى ما زالت مخططاً.</p>"
        )
    else:
        pilot = f'<p><a href="{e(pilot_href)}">{e(pilot_title)}</a> · {e(status_label(year, locale))}</p>'
        planned = "خانة درس إضافية: مخطط، وليست رابطاً." if locale == "ar" else "Another lesson slot: planned outline, not a link."
        pilot += f'<p class="note">{planned}</p>'
    nav = ['<p class="year-nav">']
    if prev_year:
        prev_label = prev_year["label_ar"] if locale == "ar" else prev_year["label_en"]
        nav.append(f'<a href="{year_href(prev_year["slug"], locale)}">{"السابق" if locale == "ar" else "Previous year"}: {e(prev_label)}</a>')
    else:
        nav.append(f'<a href="{overview}">{"نظرة عامة" if locale == "ar" else "K–12 Overview"}</a>')
    if next_year:
        next_label = next_year["label_ar"] if locale == "ar" else next_year["label_en"]
        nav.append(f'<a href="{year_href(next_year["slug"], locale)}">{"التالي" if locale == "ar" else "Next year"}: {e(next_label)}</a>')
    else:
        bridge = "/beta/k12/ar/bridge/" if locale == "ar" else "/beta/k12/bridge/"
        nav.append(f'<a href="{bridge}">{"الجسر إلى البكالوريوس" if locale == "ar" else "Next: Bridge to BA in Technology"}</a>')
    nav.append("</p>")
    headings = {
        "en": ("Core concepts this year", "AI-use mode", "Standards lens", "Pilot lessons"),
        "ar": ("المفاهيم الأساسية لهذا العام", "نمط استخدام الذكاء الاصطناعي", "عدسة المعايير", "الدروس التجريبية"),
    }[locale]
    informal = (
        "مرجع غير رسمي لأطر CCSS ELA وCCSS Math وCA NGSS ومعايير علوم الحاسوب وإطار التاريخ والعلوم الاجتماعية ومعايير الفنون. ليس طلب A–G."
        if locale == "ar"
        else "Informal reference to CCSS ELA, CCSS Math, CA NGSS, CA Computer Science Standards, the History–Social Science Framework, and CA Arts Standards. Not a UC/CSU A–G submission."
    )
    stage = year["stage_ar"] if locale == "ar" else year["stage_en"]
    theme = year["theme_ar"] if locale == "ar" else year["theme_en"]
    ai = year["ai_ar"] if locale == "ar" else year["ai_en"]
    standards = year["standards_ar"] if locale == "ar" else year["standards_en"]
    return "\n".join([
        f"    {crumb}",
        f'    <p class="eyebrow">{e(band_name)}</p>',
        f"    <h1>{e(label)}</h1>",
        f'    <p class="lede">{e(theme)}</p>',
        f'    <p class="meta">{e(stage)} · {e(status_label(year, locale))}</p>',
        f"    <h2>{headings[0]}</h2>",
        '    <div class="grid">',
        *concepts,
        "    </div>",
        f"    <h2>{headings[1]}</h2>",
        f"    <p>{e(ai)}</p>",
        f"    <h2>{headings[2]}</h2>",
        f"    <p>{e(standards)}</p>",
        f'    <p class="note">{informal}</p>',
        f"    <h2>{headings[3]}</h2>",
        f"    {pilot}",
        "    " + "".join(nav),
    ])


def bridge_body(locale: str) -> str:
    if locale == "ar":
        return '''    <p class="crumb"><a href="/beta/k12/ar/">نظرة عامة</a> · <a href="/beta/k12/ar/grades/grade-12/">الصف ١٢</a> · الجسر</p>
    <p class="eyebrow">بعد السنة الأخيرة</p>
    <h1>الجسر إلى بكالوريوس التقنية</h1>
    <p class="lede">هذا جسر غير رسمي إلى السنة الأولى. لا يمنح وحدات ولا يضمن القبول.</p>
    <p>السنة الأولى المشتركة تفتح خمسة مقررات: <a href="/courses/HUM-101/">HUM-101</a>، <a href="/courses/MATH-110/">MATH-110</a>، <a href="/courses/PHYS-110/">PHYS-110</a>، <a href="/courses/CS-110/">CS-110</a>، و<a href="/courses/WKSP-101/">WKSP-101</a>.</p>
    <p class="year-nav"><a href="/beta/k12/ar/grades/grade-12/">السابق: الصف ١٢</a></p>'''
    return '''    <p class="crumb"><a href="/beta/k12/">K–12 Overview</a> · <a href="/beta/k12/grades/grade-12/">Grade 12 · Senior</a> · Bridge</p>
    <p class="eyebrow">After Senior Year</p>
    <h1>Bridge to BA in Technology</h1>
    <p class="lede">This is an informal bridge into Year 1. It offers no credit and no admission promise.</p>
    <p>Semester 1 of the shared Foundation opens five courses: <a href="/courses/HUM-101/">HUM-101</a>, <a href="/courses/MATH-110/">MATH-110</a>, <a href="/courses/PHYS-110/">PHYS-110</a>, <a href="/courses/CS-110/">CS-110</a>, and <a href="/courses/WKSP-101/">WKSP-101</a>. The live humanities code is HUM-101. This catalog has no HUM-110.</p>
    <p class="year-nav"><a href="/beta/k12/grades/grade-12/">Previous year: Grade 12 · Senior</a> · <a href="/courses/">College course list</a></p>'''


def write(path: Path, text: str) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(text, encoding="utf-8")


def inject_ladder(index_path: Path, locale: str) -> None:
    text = index_path.read_text(encoding="utf-8")
    start = "<!-- grades:start -->"
    end = "<!-- grades:end -->"
    block = start + "\n" + ladder(locale) + "\n    " + end
    if start in text and end in text:
        before = text.split(start, 1)[0]
        after = text.split(end, 1)[1]
        text = before + block + after
    else:
        needle = '<p class="lede">'
        idx = text.find(needle)
        close = text.find("</p>", idx) + 4
        text = text[:close] + "\n\n    " + block + text[close:]
    index_path.write_text(text, encoding="utf-8")


def main() -> None:
    for locale in ("en", "ar"):
        for index, year in enumerate(YEARS):
            label = year["label_ar"] if locale == "ar" else year["label_en"]
            title = f"{label} · K–12 preview — SDIT" if locale == "en" else f"{label} · معاينة — SDIT"
            out = ROOT / ("ar/grades" if locale == "ar" else "grades") / year["slug"] / "index.html"
            write(out, page(
                locale, title, year["theme_en"], "grades",
                year_href(year["slug"], "en"), year_href(year["slug"], "ar"),
                grade_body(year, locale, index),
            ))
        bridge_dir = ROOT / ("ar/bridge" if locale == "ar" else "bridge")
        title = "Bridge to BA in Technology · K–12 preview — SDIT" if locale == "en" else "الجسر إلى البكالوريوس · معاينة — SDIT"
        write(bridge_dir / "index.html", page(
            locale, title, "Informal bridge from Grade 12 into BA Year 1.", "grades",
            "/beta/k12/bridge/", "/beta/k12/ar/bridge/", bridge_body(locale),
        ))
    inject_ladder(ROOT / "index.html", "en")
    inject_ladder(ROOT / "ar" / "index.html", "ar")
    print(f"Wrote {len(YEARS) * 2} grade pages and 2 bridge pages")


if __name__ == "__main__":
    main()
