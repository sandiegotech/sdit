#!/usr/bin/env python3
"""Run the scripts/ tests without pytest (CI uses pytest; this is for local use).

    python3 scripts/tests/run_tests.py
"""
import sys
import traceback
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent))  # scripts/
sys.path.insert(0, str(HERE))         # tests/

import test_frontmatter
import test_catalog
import test_validate
import test_arcs
import test_publishing
import test_degree_path
import test_fundamentals
import test_profile
import test_mathml

passed = failed = 0
for module in (test_frontmatter, test_catalog, test_validate, test_arcs, test_publishing, test_degree_path, test_fundamentals, test_profile, test_mathml):
    for name in sorted(dir(module)):
        if not name.startswith("test_"):
            continue
        fn = getattr(module, name)
        if not callable(fn):
            continue
        try:
            fn()
            passed += 1
            print(f"  PASS  {module.__name__}.{name}")
        except Exception:
            failed += 1
            print(f"  FAIL  {module.__name__}.{name}")
            traceback.print_exc()

print(f"\n{passed} passed, {failed} failed")
sys.exit(1 if failed else 0)
