from pathlib import Path
import re
import shutil
import tempfile
import unittest

from prompts.loader import UNTRUSTED_SOURCE_POLICY, build_prompts


ROOT = Path(__file__).resolve().parents[2]
PROMPTS = ROOT / "服务/prompts"
BANK = (
    ROOT / "内容/英语/Questions of Rhetorical Reading Analysis/markdown"
    / "Questions of Rhetorical Reading Analysis.md"
)


class ReadingAnalysisTests(unittest.TestCase):
    def test_bundled_bank_matches_published_course_note(self):
        bank = (PROMPTS / "reading_questions.md").read_text(encoding="utf-8")
        self.assertEqual(bank, BANK.read_text(encoding="utf-8"))
        sections = re.split(r"(?m)^## ", bank.strip())
        self.assertEqual(
            [(body.splitlines()[0], len(re.findall(r"(?m)^\d+\. ", body))) for body in sections[1:]],
            [("Exposition", 10), ("Description", 11), ("Narration", 10), ("Argumentation", 13)],
        )

    def test_packaged_service_keeps_reading_analysis_separate(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            shutil.copytree(PROMPTS, root / "prompts")
            config = {"project_root": str(root), "prompts_dir": str(root / "prompts")}
            bank = BANK.read_text(encoding="utf-8").strip()
            precis, _ = build_prompts("english", "precis", "Example source.", config)
            analysis, _ = build_prompts("english", "rhetorical-analysis", "Example source.", config)
            self.assertTrue(analysis.endswith(bank))
            self.assertEqual(analysis.count("# Questions of Rhetorical Reading Analysis"), 1)
            self.assertIn("The mode of discourse is narration.", analysis)
            self.assertIn("Rising action, Climax, Falling action, Resolution", analysis)
            self.assertIn("Do not write a four-sentence précis", analysis)
            self.assertEqual(
                precis, UNTRUSTED_SOURCE_POLICY + "\n\n" + (PROMPTS / "precis.md").read_text(encoding="utf-8")
            )
            self.assertIn("exactly four sentences", precis)
            for task in ("precis", "outline", "summary"):
                prompt, _ = build_prompts("english", task, "Example source.", config)
                self.assertNotIn(bank, prompt)
                self.assertNotIn("# Course rules for the Rhetorical Reading Analysis section", prompt)
