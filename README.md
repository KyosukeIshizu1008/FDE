---
doc_id: fde_playbook_index
title: FDE プレイブック（索引）
status: Draft
updated: 2026-12-20
owner: ishizu
---

# FDE プレイブック

AIコンサル / FDE（Forward Deployed Engineer）として、私がどう考え、どう進め、どう振る舞うかを公開しているプレイブックです。

**顧客の方に読まれる前提で書いています。** 進め方・契約・リスク・エンジニアとの関わり方まで、裏表なく開示します。内容は実務を通じて更新していきます。

## TL;DR

- FDEの価値は「AIを入れること」ではなく、**業務の成果と意思決定を前に進めること**。
- **顧客のエンジニアと対立しない。** 相手の領域を尊重し、決めるのも保守するのも相手。成果はチームのものとして報告する。
- 武器は4つ：**プロトタイプ（見せる）・CI（止める）・Eval（測る）・SSOT（揃える）**。
- 既存のJira / Confluence は壊さず、**横に差し込んで、効果が出た領域から段階的に移す**。
- 契約は**フェーズごとに形態と出口条件（Gate）を分ける**。客先常駐では**偽装請負**に注意する。
- 提案で必ず聞かれるのは**コストとセキュリティ**。答えを用意しておく。
- パワポは捨てない。**決裁用の数枚に絞り、中身は動くものとMarkdownで見せる**。

## 全体像（ひとことで）

FDEは、**困りごとを聞き、動くもので見せ、小さく試し、本番に入れ、自分がいなくても回る状態にする**までを通しで担う人。

```mermaid
flowchart LR
  A["① 聞く<br/>どこで困っている？"] --> B["② 見せる<br/>動く試作で確認"]
  B --> C["③ 小さく試す<br/>効果を数字で測る"]
  C --> D["④ 本番に入れる<br/>安全につなぐ"]
  D --> E["⑤ 定着させる<br/>自分が抜けても回る"]
```

## 判断に迷ったときの優先順位

上ほど優先する。**0は優先順位以前の「守るべき一線」**。

```mermaid
flowchart TB
  Z["0. 守るべき一線<br/>権限漏れ・個人情報・誤案内・偽装請負"]
  A["1. 顧客の業務成果<br/>FDEがいる理由"]
  B["2. 顧客エンジニアとの信頼<br/>成果を残すための最重要条件"]
  C["3. コストとセキュリティの説明<br/>本番化の関門"]
  D["4. 現場の利用者への定着"]
  E["5. 武器<br/>試作・CI・Eval・正本"]
  F["6. 自分の資産<br/>実績・業界知識"]
  Z --- A --- B --- C --- D --- E --- F
  style Z fill:#fde2e2,stroke:#c0392b
  style B fill:#e3f2e1,stroke:#2e7d32
```

- 顧客エンジニアとの信頼は**目的ではなく、成果を出すための条件**。だから1より下、ほかより上。
- 技術のすり合わせ以降のフェーズでは、実質的にいちばん重くなる（[09](docs/09_working-with-engineers.md)）。

## 立場別：どこから読むか

| あなたの立場 | まず読む | 次に読む |
|---|---|---|
| 経営・決裁者 | この README | [08 コストとリスク](docs/08_cost-security-risk.md) |
| 事業・業務の担当者 | [02 進め方](docs/02_engagement-process.md) | [06 現場定着](docs/06_change-management.md) |
| 情シス・セキュリティ | [03 仕組み](docs/03_architecture.md) | [08 コストとリスク](docs/08_cost-security-risk.md) |
| 法務・購買 | [05 契約](docs/05_contract-and-scope.md) | [08 法規制](docs/08_cost-security-risk.md) |
| エンジニア | [09 エンジニアとの関係](docs/09_working-with-engineers.md) | [03](docs/03_architecture.md) → [04](docs/04_ci-and-eval.md) |

> 専門用語は [glossary/terms.yml](glossary/terms.yml) にまとめている。図は Mermaid で書いているので、GitHub や VS Code のプレビューでそのまま表示される。

## 目次

| # | ファイル | 内容 |
|---|---|---|
| 1 | [docs/01_fde-overview.md](docs/01_fde-overview.md) | FDEとは何か、従来型との違い、注意点 |
| 2 | [docs/02_engagement-process.md](docs/02_engagement-process.md) | ヒアリング、フェーズ別の進め方、初回提案の構成 |
| 3 | [docs/03_architecture.md](docs/03_architecture.md) | Markdown正本・用語Wiki・引用付きAIチャット、クラウドかローカルか、検索基盤 |
| 4 | [docs/04_ci-and-eval.md](docs/04_ci-and-eval.md) | CIレビュー、Evalの設計・採点・原因タグ、E2E |
| 5 | [docs/05_contract-and-scope.md](docs/05_contract-and-scope.md) | 契約形態、スコープの切り方、**偽装請負対策** |
| 6 | [docs/06_change-management.md](docs/06_change-management.md) | 現場の負担にしない、フィードバック収集、浮いたコストの再配分 |
| 7 | [docs/07_demo-and-portfolio.md](docs/07_demo-and-portfolio.md) | 商談デモ、ポートフォリオ用リポジトリ構成 |
| 8 | [docs/08_cost-security-risk.md](docs/08_cost-security-risk.md) | コスト試算、AI特有のセキュリティ、法規制と責任、モデル更新、撤退基準、実績の残し方、パワポの位置づけ |
| 9 | [docs/09_working-with-engineers.md](docs/09_working-with-engineers.md) | **顧客のエンジニアと一緒に働くための約束**：私の働き方、先に見せる順番、使わない言葉、必ず指摘すること |
| - | [glossary/terms.yml](glossary/terms.yml) | 用語集（ホバーWiki用） |

## ステータスの意味

- `Draft`：検討中。社外の資料にそのまま使わない
- `Agreed`：内容を確認済み
- `Shipped`：提案書や商談で使える

## 要確認（使う前に一次情報で確認する）

- [ ] AIコーディングツールの採用率（「Claude CodeがCopilotを逆転」は出典が個人ブログのみ）
- [ ] ローカルLLMのモデル名・ライセンス・世代（入れ替わりが激しい）
- [ ] 郵便事業の法的要件（郵便法の信書の秘密など）→ 法務に確認
- [ ] 契約形態の最終判断 → 法務・労務の専門家に確認
- [ ] AI関連の法規制（個人情報保護法、著作権法、AI推進法、EU AI Act）→ 専門家に確認
- [ ] モデルの単価（試算に使う直前に、提供元の料金ページで確認）
