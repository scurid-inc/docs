---
hide:
  - navigation
  - toc
---

<div class="sg" markdown>

# 組織 { #organizations }

組織を作成して、デバイスをグループ化し、各エージェントが保持できるアイデンティティの数を制限します。

1. **組織を開く.** <span class="sg-d">**設定** メニューで **組織** をクリックします。</span><span class="sg-p">**管理** タブで **組織** をタップします。</span>
2. **組織を追加.** <span class="sg-d">**組織を追加** をクリックします。</span><span class="sg-p">**新しい組織** をタップします。</span>
3. **名前を付ける.** <span class="sg-d">**組織名**</span><span class="sg-p">**名前**</span> を入力します。英数字のみを使用します。
4. **エージェントごとの上限.** <span class="sg-d">**エージェントあたりの最大アイデンティティ数**</span><span class="sg-p">**エージェントあたりの最大アイデンティティ数**</span> に、1 つのエージェントに作成できるアイデンティティの最大数を入力します。
5. **組織の上限.** **最大アイデンティティ数** に、この組織で作成できるアイデンティティの最大数を入力します。
6. **作成する.** <span class="sg-d">**組織を作成** をクリックします。</span><span class="sg-p">**組織を作成** をタップします。</span> 組織が作成され、既存の組織の一覧に表示されます。

</div>
<script type="application/json" class="sg-data">
{"screens": [
  {"nav": "Organizations", "title": "組織", "status": "ベータ", "body": [
    {"t": "text", "text": "組織を管理します。", "muted": true},
    {"t": "buttons", "items": [{"label": "組織を追加", "primary": true}]},
    {"t": "rows", "chevron": false, "items": [{"label": "TestSite", "value": "エージェント 2/100 · 最大/エージェント 10"}]}],
   "phone": {"title": "管理", "status": null, "body": [
    {"t": "text", "text": "ユーザーと権限", "muted": true},
    {"t": "rows", "items": [{"label": "ユーザー"}, {"label": "ロール"}]},
    {"t": "text", "text": "ワークスペース", "muted": true},
    {"t": "rows", "items": [{"label": "組織", "hl": true}]}]}},
  {"nav": "Organizations", "title": "組織", "status": "ベータ", "body": [
    {"t": "text", "text": "組織を管理します。", "muted": true},
    {"t": "buttons", "items": [{"label": "組織を追加", "primary": true, "hl": true}]},
    {"t": "rows", "chevron": false, "items": [{"label": "TestSite", "value": "エージェント 2/100 · 最大/エージェント 10"}]}],
   "phone": {"crumb": "管理", "status": null, "body": [
    {"t": "field", "placeholder": "組織を検索"},
    {"t": "rows", "items": [{"label": "TestSite"}]},
    {"t": "buttons", "items": [{"label": "新しい組織", "primary": true, "hl": true}]}]}},
  {"nav": "Organizations", "title": "組織", "status": "ベータ", "body": [
    {"t": "text", "text": "組織を管理します。", "muted": true},
    {"t": "buttons", "items": [{"label": "組織を追加", "primary": true}]}],
   "dialog": {"title": "新しい組織を作成", "body": [
    {"t": "field", "value": "AssemblyFloor", "placeholder": "組織名", "hl": true},
    {"t": "field", "placeholder": "エージェントあたりの最大アイデンティティ数"},
    {"t": "field", "placeholder": "最大アイデンティティ数"}],
    "actions": [{"label": "キャンセル"}, {"label": "組織を作成", "primary": true}]},
   "phone": {"crumb": "管理   /   組織", "title": "新しい組織", "status": null, "dialog": null, "body": [
    {"t": "field", "label": "名前", "value": "AssemblyFloor", "hl": true},
    {"t": "field", "label": "エージェントあたりの最大アイデンティティ数"},
    {"t": "field", "label": "アイデンティティの最大数"},
    {"t": "buttons", "items": [{"label": "組織を作成", "primary": true}]}]}},
  {"nav": "Organizations", "title": "組織", "status": "ベータ", "body": [
    {"t": "text", "text": "組織を管理します。", "muted": true},
    {"t": "buttons", "items": [{"label": "組織を追加", "primary": true}]}],
   "dialog": {"title": "新しい組織を作成", "body": [
    {"t": "field", "value": "AssemblyFloor", "placeholder": "組織名"},
    {"t": "field", "value": "10", "placeholder": "エージェントあたりの最大アイデンティティ数", "hl": true},
    {"t": "field", "placeholder": "最大アイデンティティ数"}],
    "actions": [{"label": "キャンセル"}, {"label": "組織を作成", "primary": true}]},
   "phone": {"crumb": "管理   /   組織", "title": "新しい組織", "status": null, "dialog": null, "body": [
    {"t": "field", "label": "名前", "value": "AssemblyFloor"},
    {"t": "field", "label": "エージェントあたりの最大アイデンティティ数", "value": "10", "hl": true},
    {"t": "field", "label": "アイデンティティの最大数"},
    {"t": "buttons", "items": [{"label": "組織を作成", "primary": true}]}]}},
  {"nav": "Organizations", "title": "組織", "status": "ベータ", "body": [
    {"t": "text", "text": "組織を管理します。", "muted": true},
    {"t": "buttons", "items": [{"label": "組織を追加", "primary": true}]}],
   "dialog": {"title": "新しい組織を作成", "body": [
    {"t": "field", "value": "AssemblyFloor", "placeholder": "組織名"},
    {"t": "field", "value": "10", "placeholder": "エージェントあたりの最大アイデンティティ数"},
    {"t": "field", "value": "100", "placeholder": "最大アイデンティティ数", "hl": true}],
    "actions": [{"label": "キャンセル"}, {"label": "組織を作成", "primary": true}]},
   "phone": {"crumb": "管理   /   組織", "title": "新しい組織", "status": null, "dialog": null, "body": [
    {"t": "field", "label": "名前", "value": "AssemblyFloor"},
    {"t": "field", "label": "エージェントあたりの最大アイデンティティ数", "value": "10"},
    {"t": "field", "label": "アイデンティティの最大数", "value": "100", "hl": true},
    {"t": "buttons", "items": [{"label": "組織を作成", "primary": true}]}]}},
  {"nav": "Organizations", "title": "組織", "status": "ベータ", "body": [
    {"t": "text", "text": "組織を管理します。", "muted": true},
    {"t": "buttons", "items": [{"label": "組織を追加", "primary": true}]}],
   "dialog": {"title": "新しい組織を作成", "body": [
    {"t": "field", "value": "AssemblyFloor", "placeholder": "組織名"},
    {"t": "field", "value": "10", "placeholder": "エージェントあたりの最大アイデンティティ数"},
    {"t": "field", "value": "100", "placeholder": "最大アイデンティティ数"}],
    "actions": [{"label": "キャンセル"}, {"label": "組織を作成", "primary": true, "hl": true}]},
   "phone": {"crumb": "管理   /   組織", "title": "新しい組織", "status": null, "dialog": null, "body": [
    {"t": "field", "label": "名前", "value": "AssemblyFloor"},
    {"t": "field", "label": "エージェントあたりの最大アイデンティティ数", "value": "10"},
    {"t": "field", "label": "アイデンティティの最大数", "value": "100"},
    {"t": "buttons", "items": [{"label": "組織を作成", "primary": true, "hl": true}]}]}}
]}
</script>


### 前提条件 { #pre-requisites }
1. Scurid Server と App のインストールと設定が正常に完了していることを確認します。
2. ユーザーのオンボーディングが正常に完了していることを確認します。

## 組織を作成する { #creating-an-organization }
手順は、このページ上部のガイドにあります。 開始する前に、Scurid App を開き、オンボーディング時に作成したパスフレーズでログインします。

![オンボーディングプロセス](../img/v23-0-2/login.png)

![オンボーディングプロセス](../img/v26-1-3/ja/orgs-list-dark.png#only-dark) ![オンボーディングプロセス](../img/v26-1-3/ja/orgs-list-light.png#only-light)

![組織](../img/v26-1-3/ja/org-add-dialog-dark.png#only-dark) ![組織](../img/v26-1-3/ja/org-add-dialog-light.png#only-light)

| フィールド | 入力できる値 |
|---|---|
| **組織名** | 英数字のみ。スペースは使用できません。 |
| **エージェントあたりの最大アイデンティティ数** | 0 より大きい整数。**最大アイデンティティ数** 以下にします。 |
| **最大アイデンティティ数** | 0 より大きい整数。**エージェントあたりの最大アイデンティティ数** 以上にします。 |

## 組織にデバイスを追加する { #add-device-to-organization }
1. 組織の一覧から組織を選択します。 ![組織](../img/v26-1-3/ja/orgs-list-dark.png#only-dark) ![組織](../img/v26-1-3/ja/orgs-list-light.png#only-light)
2. **デバイスを追加** をクリックします ![組織](../img/v26-1-3/ja/org-devices-dark.png#only-dark) ![組織](../img/v26-1-3/ja/org-devices-light.png#only-light)
3. 検索ボックスで、追加するデバイスを検索します。
4. デバイスを選択し、**Add Selected** をクリックします。 ![組織](../img/v26-1-3/ja/org-add-device-dark.png#only-dark) ![組織](../img/v26-1-3/ja/org-add-device-light.png#only-light)
5. デバイスが組織に追加されました。 ![組織](../img/v26-1-3/ja/org-devices-dark.png#only-dark) ![組織](../img/v26-1-3/ja/org-devices-light.png#only-light)

## アイデンティティの割り当て状況を確認する { #check-identities-allotment-status }
1. 組織の一覧から組織を選択します。 ![組織](../img/v26-1-3/ja/orgs-list-dark.png#only-dark) ![組織](../img/v26-1-3/ja/orgs-list-light.png#only-light).
2. **アイデンティティの概要** をクリックします ![組織](../img/v26-1-3/ja/org-identities-dark.png#only-dark) ![組織](../img/v26-1-3/ja/org-identities-light.png#only-light)

## エージェントごとのアイデンティティ上限数を更新する { #update-maximum-identities-limit-for-each-agent }
1. 組織の一覧から組織を選択します。 ![組織](../img/v26-1-3/ja/orgs-list-dark.png#only-dark) ![組織](../img/v26-1-3/ja/orgs-list-light.png#only-light).
2. **設定** をクリックします ![組織](../img/v26-1-3/ja/org-settings-dark.png#only-dark) ![組織](../img/v26-1-3/ja/org-settings-light.png#only-light)
3. 数を更新します。
4. 右下にある  **保存** ボタンをクリックします。
5. エージェントあたりのアイデンティティ上限が更新されました。

## 組織を削除する { #delete-organization }
1. 組織の一覧から組織を選択します。 ![組織](../img/v26-1-3/ja/orgs-list-dark.png#only-dark) ![組織](../img/v26-1-3/ja/orgs-list-light.png#only-light).
2. **設定** をクリックします ![組織](../img/v26-1-3/ja/org-settings-dark.png#only-dark) ![組織](../img/v26-1-3/ja/org-settings-light.png#only-light)
3. **組織を削除** ボタンをクリックします。
4. **削除** ボタンをクリックします。
5. 組織が削除されました。
