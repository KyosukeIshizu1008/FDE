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
- 使う道具は4つ：**プロトタイプ（見せる）・CI（止める）・Eval（測る）・SSOT（揃える）**。
- 既存のJira / Confluence は壊さず、**横に差し込んで、効果が出た領域から段階的に移す**。
- 契約は**フェーズごとに形態と出口条件（Gate）を分ける**。客先常駐では**偽装請負**に注意する。
- 提案で必ず聞かれるのは**コストとセキュリティ**。答えを用意しておく。
- パワポは捨てない。**決裁用の数枚に絞り、中身は動くものとMarkdownで見せる**。

## すべての案件での約束

1. **顧客のコードやデータを、許可なく私のAIツールに入れません。** 使ってよいツールと範囲は、契約前に書面で確認します。許可がなければ、顧客が契約しているツールを使うか、AIを使わずに作業します。
2. **PoCではダミーデータか公開データだけを使います。** 実データは、閉域などの条件に合意してから扱います。
3. **顧客のエンジニアより先に、経営層へデモを見せません**（[09](docs/09_working-with-engineers.md)）。
4. **セキュリティ・権限・誤案内の問題は、必ず指摘します。**
5. **私がいなくても、顧客だけで直せる形で引き継ぎます。**

## 私がやらないこと

- 基幹システムや本番DBへの直接の書き込み・改修
- 法務や規程の解釈についての最終判断（保留とエスカレーションの仕組みまでを作ります）
- 顧客の社員からの直接の指示で働くこと（偽装請負にならないよう、窓口を一本化します。[05](docs/05_contract-and-scope.md)）
- 人員削減を前提にした効率化の設計（[06](docs/06_change-management.md)）
- 夜間のGPU貸し出しなど、顧客データを外部の共有環境に置く構成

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
  E["5. 道具<br/>試作・CI・Eval・正本"]
  Z --- A --- B --- C --- D --- E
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
| 7 | [docs/07_demo-and-portfolio.md](docs/07_demo-and-portfolio.md) | 10分のデモ、サンプル規程、本番化で残る作業 |
| 8 | [docs/08_cost-security-risk.md](docs/08_cost-security-risk.md) | コスト試算、AI特有のセキュリティ、法規制と責任、モデル更新、撤退基準 |
| 9 | [docs/09_working-with-engineers.md](docs/09_working-with-engineers.md) | **顧客のエンジニアと一緒に働くための約束**：私の働き方、先に見せる順番、使わない言葉、必ず指摘すること |
| - | [glossary/terms.yml](glossary/terms.yml) | 用語集（ホバーWiki用） |

## ライセンス

この文書は [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.ja) で公開しています。出典を示せば、自由に使い、改変できます。
