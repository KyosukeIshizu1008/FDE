---
doc_id: demo_and_portfolio
title: 商談デモとポートフォリオ
status: Draft
updated: 2026-12-20
---

# 商談デモとポートフォリオ

## TL;DR

- 見せるのは4つ：**① 迷わない（用語ホバー）→ ② 根拠つきで答える → ③ 誤った改定を止める（CI）→ ④ 測る（Eval）**。
- **データはすべてダミー**。冒頭で明言する。
- 成功例より、**CIが誤りを止めた瞬間**の方が説得力がある。
- **経営層に見せる前に、顧客のエンジニアに先に見せる**（[09](09_working-with-engineers.md)）。

## 1. プロトタイプの位置づけ

- **作るべき**：社内問い合わせ、議事録や稟議の整形、RAGの検索体験など、出力の見た目の差が価値に直結する案件。
- **作らない、または軽くする**：全社ガバナンスの策定、大規模刷新、法務が主テーマの案件。
- ルール：**1ユースケース・1画面**。「仮説検証用のモック（精度保証なし）」と明言する。最後に「本番化で解くべき論点」を添える。
- 作り込みすぎない（「もうこれでいい」と誤解される）。

## 2. 10分の商談デモ

```mermaid
flowchart LR
  A["1分<br/>迷わない<br/>用語ホバー"] --> B["2分<br/>根拠つきで答える<br/>AIチャット"]
  B --> C["3分<br/>止める<br/>CIが差し戻す"]
  C --> D["2分<br/>測る<br/>Evalの差分"]
  D --> E["2分<br/>次の一歩<br/>小さなPoCの提案"]
```

| 時間 | 内容 |
|---|---|
| 1分 | Wiki：規程のページで用語にホバーする →「新任でも止まらない」 |
| 2分 | チャット：通常の質問 → Draft罠 → 権限・未定義の質問（根拠、施行日、保留を確認） |
| 3分 | 壊れたPR：`Draft` を `Shipped` に書き換えると CI が Block する |
| 2分 | Eval の差分：「MDを直すか、AIを直すか」の切り分け |
| 2分 | 締め：「まずは1業務・20文書前後で同じ型を回すPoCから」 |

### サンプル規程（ダミー）

```markdown
---
doc_id: mail_registered
title: 書留の窓口確認ガイド（サンプル）
status: Shipped
effective_date: 2025-04-01
acl_group: counter
owner: operations_sample
---

# 書留（サンプル規程）
引受時は、**要償額**の申告の有無と、控えの発行条件を確認する。

## 例外・保留（HITL）
- 規程にない特殊な形状や、判断に迷う申告は確定させずに**保留**とし、局内の責任者に回す。
- 検討中の改定案（`Draft`）は窓口での案内に使わない。
```

> 実在する組織の規程に見えないよう、「サンプル」と明記し、数値は架空にする。

## 3. ポートフォリオ用のリポジトリ構成

```
demo-fde-ssot/
├── README.md                    # 3分でわかる狙い、デモ手順、「ダミーデータのみ」の明記
├── AGENTS.md / CLAUDE.md        # AIエージェント向けの禁止事項と完了条件
├── glossary/terms.yml           # 用語辞書（10〜15語）
├── docs/
│   ├── _meta_schema.md          # Frontmatterの規約
│   ├── mail_registered.md       # Shipped
│   └── option_pilot_draft.md    # Draft（罠）
├── eval/
│   ├── dataset.jsonl            # 30問前後
│   └── run_eval.py              # 採点と原因タグのレポート
├── scripts/
│   ├── ci_deterministic.py      # Block
│   ├── ci_ai_review.py          # Warn（最大3点）
│   └── build_wiki_and_index.py  # ホバー注釈とチャンクを作る
├── app/                         # Wikiビューアとサイドバーのチャット
└── .github/workflows/pr_gate.yml
```

### `AGENTS.md` に書くこと（どのAIツールでも共通）
- `eval/dataset.jsonl` の期待値を勝手に変えない。`skip` を追加しない。
- `Draft` を確定扱いにしない。
- 完了条件：決定論CIを通り、`run_eval.py` の差分を確認したこと。
- PRの本文に「MDの修正か、AIの改修か」を1行書く。

## 4. 作る順番（4日間）

| 日 | 作るもの |
|---|---|
| Day 1 | ダミー規程MD、`terms.yml`、`ci_deterministic.py`（まず止められるようにする） |
| Day 2 | `build_wiki_and_index.py`、ホバー対応Wiki、引用付きチャット |
| Day 3 | `dataset.jsonl`（20〜30問）、`run_eval.py`、`pr_gate.yml` |
| Day 4 | わざと壊したPRを1本、90秒のデモ動画、商談用のサマリー |

## 5. AIコーディングツールの選び方

- **完走を優先するなら**：すでに契約していて手になじんでいるもの1つで通し切る（Claude Code / Codex / Gemini CLI など）。
- **偏りを減らすなら**：実装とAIレビューで別系統のモデルを使う。
- **顧客案件では**：顧客の既存契約（Microsoft / GitHub、Google、OpenAI、Anthropic）に合わせ、どのツールでも同じルールで動くように規約を `AGENTS.md` に置く。
- ⚠ 「どのツールが一番採用されているか」は調査によって結果が割れる。数字を使うなら一次ソースを確認する。

## 6. 本番化で残る差分（デモに1枚添える）

- SSO / ACLの同期
- 閉域またはオンプレへの移行
- 法務の承認フロー
- 運用担当、改定時の再インデックスと通知
- **契約形態と指示の流れ**（[05](05_contract-and-scope.md)）
