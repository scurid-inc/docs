---
hide:
  - navigation
  - toc
---

<div class="sg" markdown>

# ロール { #roles }

カスタムロールを作成し、そのロールのユーザーが読み取り、書き込み、更新、削除できる対象を設定します。

1. **ロールを開く.** **設定** メニューの **ロール** に移動します。
2. **リストを開く.** **ロール** ドロップダウンをクリックします。
3. **ロール名を入力.** リストの一番下にある **新しいロールを追加** フィールドに名前を入力します。
4. **追加する.** フィールドの横の **+** ボタンをクリックします。
5. **ロールを選択.** **ロール** ドロップダウンで、新しいロールを選択します。
6. **アクセス権を設定.** **デバイス**、**データ**、**ログ**、**設定** で、必要に応じて **読み取り**、**書き込み**、**更新**、**削除** を選択します。

</div>
<script type="application/json" class="sg-data">
{"phone": false, "screens": [
  {"nav": "Roles", "title": "ロール", "body": [
    {"t": "text", "text": "ユーザーロールを管理します。", "muted": true},
    {"t": "select", "label": "ロール", "value": "ADMINISTRATOR"},
    {"t": "text", "text": "デバイス"},
    {"t": "check", "label": "読み取り", "on": true},
    {"t": "check", "label": "書き込み", "on": true}]},
  {"nav": "Roles", "title": "ロール", "body": [
    {"t": "text", "text": "ユーザーロールを管理します。", "muted": true},
    {"t": "select", "label": "ロール", "value": "ADMINISTRATOR", "hl": true},
    {"t": "text", "text": "デバイス"},
    {"t": "check", "label": "読み取り", "on": true},
    {"t": "check", "label": "書き込み", "on": true}]},
  {"nav": "Roles", "title": "ロール", "body": [
    {"t": "text", "text": "ロール", "muted": true},
    {"t": "rows", "chevron": false, "items": [
      {"label": "ADMINISTRATOR", "bold": true},
      {"label": "GUEST"},
      {"label": "STANDARD"}]},
    {"t": "field", "value": "MY CUSTOM ROLE", "placeholder": "新しいロールを追加", "hl": true},
    {"t": "buttons", "items": [{"label": "+"}]}]},
  {"nav": "Roles", "title": "ロール", "body": [
    {"t": "text", "text": "ロール", "muted": true},
    {"t": "rows", "chevron": false, "items": [
      {"label": "ADMINISTRATOR", "bold": true},
      {"label": "GUEST"},
      {"label": "STANDARD"}]},
    {"t": "field", "value": "MY CUSTOM ROLE", "placeholder": "新しいロールを追加"},
    {"t": "buttons", "items": [{"label": "+", "hl": true}]}]},
  {"nav": "Roles", "title": "ロール", "body": [
    {"t": "text", "text": "ロール", "muted": true},
    {"t": "rows", "chevron": false, "items": [
      {"label": "ADMINISTRATOR", "bold": true},
      {"label": "GUEST"},
      {"label": "MY CUSTOM ROLE", "hl": true},
      {"label": "STANDARD"}]},
    {"t": "field", "placeholder": "新しいロールを追加"}]},
  {"nav": "Roles", "title": "ロール", "body": [
    {"t": "select", "label": "ロール", "value": "MY CUSTOM ROLE"},
    {"t": "text", "text": "デバイス"},
    {"t": "check", "label": "読み取り", "on": true},
    {"t": "check", "label": "書き込み", "on": true, "hl": true},
    {"t": "check", "label": "更新", "on": false},
    {"t": "check", "label": "削除", "on": false}]}
]}
</script>

## デフォルトのロール { #default-roles }

1. Scurid App にログインします。
2. **設定** メニューの **ロール** に移動します。
3. デフォルトのロールとその権限を確認します。  
   ![デフォルトのロール](../img/v26-1-3/ja/roles-default-dark.png#only-dark) ![デフォルトのロール](../img/v26-1-3/ja/roles-default-light.png#only-light)

## 新しいロールを作成する { #creating-a-new-role }
手順は、このページ上部のガイドにあります。

![新しいロールの追加](../img/v26-1-3/ja/roles-dropdown-dark.png#only-dark) ![新しいロールの追加](../img/v26-1-3/ja/roles-dropdown-light.png#only-light)

新しいロールは、**デバイス**、**データ**、**ログ**、**設定** に **読み取り** が選択された状態で作成されます。アクセス権の変更は、変更するたびに保存されます。

!!! info
    
    デフォルトのロールは削除できません。


## ロールを削除する { #deleting-a-role }
1. 削除するロールをドロップダウンから選択します。
2. **ロールを削除** ボタンをクリックします。  
   ![ロールの削除](../img/v26-1-3/ja/roles-custom-dark.png#only-dark) ![ロールの削除](../img/v26-1-3/ja/roles-custom-light.png#only-light)
3. **確認** をクリックします。
