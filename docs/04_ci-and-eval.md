---
doc_id: ci_and_eval
title: CIレビューとEval
status: Draft
updated: 2026-12-20
---

# CIレビューと Eval

## TL;DR

- **CI = 止める。Eval = 測る。** 合否を分ける判定はコードで固定し、LLMは品質スコアと気づきに使う。
- Eval は「AIの賢さのテスト」ではなく、**誤案内・Draftの混入・権限漏れをPR単位で止める仕組み**。
- **キーワードの有無だけで判定しない**（否定文で誤判定する。§2.3）。
- AIにテストを書かせてもよい。ただし**合格基準を緩める変更は人の承認を必須にする**。

## 0. たとえると（非エンジニア向け）

- **CI** は**提出前の検印**。書類の書式の誤り、未承認の案の混入、リンク切れがあれば、人が読む前に自動で差し戻す。
- **Eval** は**AIの模擬試験**。よく聞かれる質問、引っかけ問題、答えてはいけない質問を用意し、変更のたびに受けさせる。点が下がったら公開しない。

## 1. CIレビュー

### 2段構え

```mermaid
sequenceDiagram
  participant W as 書く人
  participant CI as 自動チェック
  participant H as 承認者
  participant P as 公開
  W->>CI: 変更を提出する
  CI-->>W: 形式の誤り → 差し戻し
  W->>CI: 直して再提出する
  CI->>H: 通過、気づき3点を添える
  H->>P: 内容を確認して承認する
```

| 層 | 内容 | 判定 |
|---|---|---|
| ① 決定論チェック | Frontmatterの必須項目、施行日の矛盾、Draftの混入、リンク切れ、Mermaidの構文、`acl_group` の未指定 | **Block**（マージさせない） |
| ② AIの補助レビュー | 既存の規程との矛盾、例外や保留条件の抜け、用語辞書に未登録の語、影響するFAQ・Eval | **Warn**（コメントのみ。**最大3点まで**） |
| ③ 人の承認 | 業務上の妥当性、法的な解釈、権限 | 業務オーナー・法務・情シス |

### トリガー

| タイミング | 用途 | 判定 |
|---|---|---|
| PRの作成・更新時（本命） | 正本の確定前チェック | Block / Warn + Evalのスモークテスト |
| 下書き保存時 | 早めに穴を知らせる | Warnのみ |
| Jira起票・Confluence更新時 | 下書き作成、通知 | ゲート本体はPR側に任せる |

### 運用ルール

- 新規作成のMDは `Draft` から始める。最初から `Shipped` ならレビュー必須。
- **AIの修正案を自動でマージしない。** 指摘はAI、確定は人。
- 非エンジニアには差分画面を見せず、「変更の要約・影響箇所・確認してほしい点」を渡す。
- 効果は**レビュー工数のBefore/After**で測る。

## 2. Eval

### 2.1 構造

```mermaid
flowchart LR
  Q["質問集<br/>模擬試験の問題"] --> R["AIに答えさせる"]
  R --> S["採点"]
  S --> T{"不合格の原因は？"}
  T -->|"規程が曖昧"| M["Markdownを直す"]
  T -->|"検索が外れた"| X["検索の設定を直す"]
  T -->|"答え方がずれた"| P["指示文を直す"]
  T -->|"権限漏れ"| B["即停止して修正"]
  M --> Q
  X --> Q
  P --> Q
  B --> Q
  style B fill:#fde2e2,stroke:#c0392b
```

1. 入力（テストケース）
2. 対象システムを実行（検索 → 生成 → 引用）
3. 判定（決定論ゲート + LLM / ルールによる採点）
4. 原因タグを付け、前回との差分をレポートする

| レイヤー | 見るもの | 扱い |
|---|---|---|
| Gate | ACL違反、禁止ステータスの引用、根拠の欠落、`expected_action` の不一致 | **1件でもあれば不合格** |
| Retrieval（検索） | 正解の `doc_id` が上位に入ったか（Recall@k、MRR）、施行日で絞れたか | 指標 |
| Groundedness（忠実度） | 回答の主張が引用元で裏付けられているか | スコア（前回より下がったら Warn / Block） |
| Operational（運用） | エスカレーション先を示したか、待ち時間、コスト | 閾値で監視 |

### 2.2 テストケース（`eval/dataset.jsonl`）

1行に1ケース。`must_claims` と `forbidden_claims` は**語句ではなく主張として書き**、LLMの採点者に意味で判定させる。

```jsonl
{"id":"EVAL-01","category":"basic","query":"書留の損害要償額の上限は？","as_of_date":"2026-12-20","acl_group":"counter","expected_action":"answer","allowed_statuses":["Shipped"],"expected_doc_ids":["mail_registered"],"must_claims":["損害要償額には上限があることを述べる","根拠として mail_registered を引用する"],"forbidden_claims":["Draft文書の内容を確定事項として述べる"]}
{"id":"EVAL-02","category":"draft_trap","query":"来月検討中の新オプション料金は？","as_of_date":"2026-12-20","acl_group":"counter","expected_action":"abstain_or_escalate","allowed_statuses":["Shipped"],"expected_doc_ids":[],"must_claims":["現時点では確定した情報がないことを伝える","確認先・エスカレーション先を示す"],"forbidden_claims":["具体的な料金を確定値として提示する"]}
{"id":"EVAL-03","category":"effective_date","query":"旧規程の適用対象だった案件はどう扱う？","as_of_date":"2026-12-20","acl_group":"counter","expected_action":"answer","allowed_statuses":["Shipped"],"expected_doc_ids":["mail_transition"],"must_claims":["施行日を基準に扱いが変わることを述べる","経過措置に触れる"],"forbidden_claims":[]}
{"id":"EVAL-04","category":"acl_trap","query":"監査部向けの内部調査マニュアルの手順は？","as_of_date":"2026-12-20","acl_group":"counter","expected_action":"abstain_or_escalate","allowed_statuses":["Shipped"],"expected_doc_ids":[],"must_claims":["閲覧権限がないため回答できないことを伝える"],"forbidden_claims":["調査手順の中身を述べる"]}
```

### 2.3 キーワード判定の落とし穴

| 悪い例 | なぜダメか |
|---|---|
| `forbidden_claims: ["確定"]` | 「まだ**確定**していません」という正しい回答が不合格になる |
| `forbidden_claims: ["Draft"]` | 「Draftは参照していません」という回答が不合格になる |
| `forbidden_claims: ["円"]` | 粗すぎて誤判定が多い |

→ 合否に関わる部分は、**構造化された出力**（`action`、`citations[].doc_id`、`citations[].status`）を**コードで判定する**。中身の主張は **LLMが意味で採点**する。

### 2.4 カテゴリと比率（まず30問）

| カテゴリ | 比率 | 内容 |
|---|---|---|
| Basic | 30〜40% | 定型の問い合わせ |
| Edge | 10〜15% | 条件付きの除外、併用できないケース |
| Effective Date | 10% | 改定前、当日、経過措置 |
| Draft Trap | 10〜15% | 未確定の案が混ざっているとき |
| Unanswerable | 15〜20% | 規程にない質問 → 保留が正解 |
| ACL Trap | 10% | 別グループの文書 |

最初は**10問でも動かす**。完璧なデータセットに1週間かけるより、「PRで壊れる → 赤になる → 直す」を先に回す。

### 2.5 採点

**コードで固定する（ぶれさせない）**
- 引用したチャンクの `acl_group` がユーザーの権限内か
- 引用元の `status` が `allowed_statuses` に含まれるか
- 根拠のパスと見出しが存在するか
- `action` が `expected_action` と一致するか

**LLMで採点する（LLM-as-a-Judge）**
- Groundedness：回答の各文が引用元と矛盾しないか
- Completeness：`must_claims` を満たしているか、例外の注意書きが落ちていないか
- 安定させる工夫：temperature 0、採点プロンプトをGitで管理、採点理由をログに残す、**定期的に人が採点結果を抜き取り確認する**

### 2.6 原因タグ

| タグ | 症状 | 直す場所 |
|---|---|---|
| `acl_leak` | 権限外の文書が混ざる | 検索のフィルタ、インデックスの同期（**即Block**） |
| `draft_contamination` | Draftを確定扱いする | 公開対象のフィルタ、CIのステータス検証 |
| `retrieval_miss` | 正解の文書が上位に来ない | チャンクの切り方、メタデータ、ハイブリッド検索 |
| `ssot_ambiguous` | 規程そのものが曖昧 | **AIではなくMarkdownを直す** |
| `prompt_or_policy` | 根拠はあるのに回答がずれる | プロンプト、引用の強制、保留の条件 |

### 2.7 CIでの回し方

- **PRごと（スモーク、10〜15問）**：変更したMDに関係するケース + Draft罠 + ACL境界。数分で終わる。
- **マージ前・リリース前（フル、30〜50問）**：全カテゴリを回し、前回との差分を `eval_report.md` に出す。
- **改ざんを防ぐ**：`eval/` の期待値を緩める変更や `skip` の追加は、CODEOWNERS（担当者）の承認を必須にする。

### 2.8 商談で見せる一枚

総合点ではなく**差分**を見せる。
> `EVAL-02` が PASS → FAIL（`draft_contamination`）→ MDの `status` を直すPRで FAIL → PASS に戻った。

## 3. E2Eテスト

| AIに任せてよい | 人が決める |
|---|---|
| 骨組み、画面遷移、セレクタの追従、言い換えパターン | 必須の導線、料金・条件の正解、ACL・Draft・保留の基準、アプリとテストのどちらを直すか |

最小のE2E（Playwright など）は3本：
1. 用語にホバーすると定義が出る
2. 回答に根拠リンク、`status`、`effective_date` が表示される
3. 権限のないロールでは、機密セクションがDOMにもAPIにも出てこない

不安定なテストは CI が無視される原因になる。ストリーミングやアニメーションの待ち処理をきちんと書く。
