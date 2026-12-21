"""Wiki（MkDocs）用の原稿を site_src/ に組み立てる。

正本は README.md・docs/・glossary/terms.yml のまま変えない。
ここで行うのは、サイト用のコピーとリンクの書き換え、用語集ページとホバー用データの生成だけ。
"""
import json
import re
import shutil
from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "site_src"


def main() -> None:
    if OUT.exists():
        shutil.rmtree(OUT)
    (OUT / "javascripts").mkdir(parents=True)

    # 各章
    for md in sorted((ROOT / "docs").glob("*.md")):
        shutil.copy(md, OUT / md.name)

    # トップページ（README のリンクをサイト用に書き換える）
    readme = (ROOT / "README.md").read_text(encoding="utf-8")
    readme = readme.replace("](docs/", "](")
    readme = readme.replace("](glossary/terms.yml)", "](glossary.md)")
    (OUT / "index.md").write_text(readme, encoding="utf-8")

    # 用語集ページ
    terms = yaml.safe_load((ROOT / "glossary" / "terms.yml").read_text(encoding="utf-8"))["terms"]
    rows = "\n".join(f"| **{t['term']}** | {t['short_def']} |" for t in sorted(terms, key=lambda t: t["term"]))
    (OUT / "glossary.md").write_text(
        "---\ntitle: 用語集\n---\n\n# 用語集\n\n"
        "本文中の用語にマウスを乗せると、ここにある説明が表示されます。\n\n"
        f"| 用語 | 説明 |\n|---|---|\n{rows}\n",
        encoding="utf-8",
    )

    # ホバー用データ
    data = [{"term": t["term"], "def": t["short_def"], "mode": t.get("match_mode", "first_only")} for t in terms]
    (OUT / "javascripts" / "glossary-data.js").write_text(
        "window.GLOSSARY = " + json.dumps(data, ensure_ascii=False) + ";\n", encoding="utf-8"
    )
    shutil.copy(ROOT / "web" / "glossary.js", OUT / "javascripts" / "glossary.js")
    shutil.copy(ROOT / "web" / "extra.css", OUT / "javascripts" / "extra.css")


if __name__ == "__main__":
    main()
