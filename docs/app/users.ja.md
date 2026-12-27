---
hide:
  - navigation
  - toc
---

<div class="sg" markdown>

# チームメンバーとデバイスユーザー { #team-members-and-device-users }

Scurid App で一緒に作業するチームメンバーを招待します。

1. **ユーザーを開く.** <span class="sg-d">**設定** メニューで **ユーザー** をクリックします。</span><span class="sg-p">**管理** タブで **ユーザー** をタップします。</span>
2. **チームメンバーを開く.** **チームメンバー** タブを<span class="sg-d">クリック</span><span class="sg-p">タップ</span>します。
3. **チームメンバーを追加.** **チームメンバーを追加** を<span class="sg-d">クリック</span><span class="sg-p">タップ</span>します。
4. **詳細を入力.** **ロール** を選び、ユーザーのメールアドレスと名前を入力します。
5. **招待を送信.** <span class="sg-d">**招待** をクリックします。</span><span class="sg-p">**招待を送信** をタップします。</span> ユーザーに、24 時間有効な招待コードを記載したメールが届きます。

</div>
<script type="application/json" class="sg-data">
{"screens": [
  {"nav": "Users", "title": "ユーザー", "body": [{"t": "text", "text": "ユーザーを管理します。", "muted": true}, {"t": "tabs", "items": ["デバイスユーザー", "チームメンバー"], "on": 0}, {"t": "field", "placeholder": "名前またはメールアドレスで検索"}, {"t": "buttons", "items": [{"label": "ユーザーを追加", "primary": true}]}], "phone": {"title": "管理", "body": [{"t": "text", "text": "ユーザーと権限", "muted": true}, {"t": "rows", "items": [{"label": "ユーザー", "hl": true}, {"label": "ロール"}]}, {"t": "text", "text": "ワークスペース", "muted": true}, {"t": "rows", "items": [{"label": "組織"}]}]}},
  {"nav": "Users", "title": "ユーザー", "body": [{"t": "text", "text": "ユーザーを管理します。", "muted": true}, {"t": "tabs", "items": ["デバイスユーザー", "チームメンバー"], "on": 0, "hl": 1}, {"t": "field", "placeholder": "名前またはメールアドレスで検索"}, {"t": "buttons", "items": [{"label": "ユーザーを追加", "primary": true}]}], "phone": {"crumb": "管理", "body": [{"t": "tabs", "items": ["デバイスユーザー", "チームメンバー"], "on": 0, "hl": 1}, {"t": "field", "placeholder": "名前またはメールアドレスで検索"}, {"t": "buttons", "items": [{"label": "ユーザーを追加", "primary": true}]}]}},
  {"nav": "Users", "title": "ユーザー", "body": [{"t": "text", "text": "ユーザーを管理します。", "muted": true}, {"t": "tabs", "items": ["デバイスユーザー", "チームメンバー"], "on": 1}, {"t": "field", "placeholder": "名前またはメールアドレスで検索"}, {"t": "buttons", "items": [{"label": "チームメンバーを追加", "primary": true, "hl": true}]}], "phone": {"crumb": "管理", "body": [{"t": "tabs", "items": ["デバイスユーザー", "チームメンバー"], "on": 1}, {"t": "field", "placeholder": "名前またはメールアドレスで検索"}, {"t": "buttons", "items": [{"label": "チームメンバーを追加", "primary": true, "hl": true}]}]}},
  {"nav": "Users", "title": "ユーザー", "body": [{"t": "text", "text": "ユーザーを管理します。", "muted": true}, {"t": "tabs", "items": ["デバイスユーザー", "チームメンバー"], "on": 1}, {"t": "field", "placeholder": "名前またはメールアドレスで検索"}, {"t": "buttons", "items": [{"label": "チームメンバーを追加", "primary": true}]}], "dialog": {"title": "チームメンバーを招待", "body": [{"t": "select", "label": "ロール", "value": "GUEST"}, {"t": "field", "placeholder": "メールアドレス", "value": "colleague@example.com", "hl": true}, {"t": "field", "placeholder": "名"}, {"t": "field", "placeholder": "姓"}], "actions": [{"label": "キャンセル"}, {"label": "招待", "primary": true}]}, "phone": {"crumb": "ユーザー", "title": "チームメンバーを招待", "dialog": null, "body": [{"t": "field", "placeholder": "メールアドレス", "value": "colleague@example.com", "hl": true}, {"t": "field", "placeholder": "名"}, {"t": "field", "placeholder": "姓"}, {"t": "rows", "items": [{"label": "ロール", "value": "GUEST"}]}, {"t": "buttons", "items": [{"label": "招待を送信", "primary": true}]}]}},
  {"nav": "Users", "title": "ユーザー", "body": [{"t": "text", "text": "ユーザーを管理します。", "muted": true}, {"t": "tabs", "items": ["デバイスユーザー", "チームメンバー"], "on": 1}, {"t": "field", "placeholder": "名前またはメールアドレスで検索"}, {"t": "buttons", "items": [{"label": "チームメンバーを追加", "primary": true}]}], "dialog": {"title": "チームメンバーを招待", "body": [{"t": "select", "label": "ロール", "value": "GUEST"}, {"t": "field", "placeholder": "メールアドレス", "value": "colleague@example.com"}, {"t": "field", "placeholder": "名"}, {"t": "field", "placeholder": "姓"}], "actions": [{"label": "キャンセル"}, {"label": "招待", "primary": true, "hl": true}]}, "phone": {"crumb": "ユーザー", "title": "チームメンバーを招待", "dialog": null, "body": [{"t": "field", "placeholder": "メールアドレス", "value": "colleague@example.com"}, {"t": "field", "placeholder": "名"}, {"t": "field", "placeholder": "姓"}, {"t": "rows", "items": [{"label": "ロール", "value": "GUEST"}]}, {"t": "buttons", "items": [{"label": "招待を送信", "primary": true, "hl": true}]}]}}
]}
</script>

Scurid Server と App を使って、組織内のユーザーを作成し、一緒に作業できるように招待できます。

### 前提条件 { #pre-requisites }
Scurid Server と App のインストールと設定が正常に完了していることを確認します。

## ユーザーを作成して招待する { #creating-and-inviting-a-user }

手順は、このページ上部のガイドにあります。 開始する前に、Scurid App を開き、オンボーディング時に作成したパスフレーズでログインします。

![オンボーディングプロセス](../img/v23-0-2/login.png)

![オンボーディングプロセス](../img/v26-1-3/ja/users-team-dark.png#only-dark) ![オンボーディングプロセス](../img/v26-1-3/ja/users-team-light.png#only-light)

![オンボーディングプロセス](../img/v26-1-3/ja/user-invite-team-dark.png#only-dark) ![オンボーディングプロセス](../img/v26-1-3/ja/user-invite-team-light.png#only-light)

ユーザーが 24 時間以内に招待を完了しなかった場合は、招待フォームに入力して招待を再送信します。

## 招待を承諾する { #accepting-an-invite }
1. [Downloads](https://scurid.com/downloads) から App をダウンロードします
2. App を起動し、**ログイン** に切り替えます
3. 次をクリックします ![招待を承諾する](../img/v23-0-2/scurid-launch.png)
4. 招待されたサーバーとポートを入力し、**次へ** をクリックします。 ![招待を承諾する](../img/v23-0-2/existing-server-info.png)
5. メールで受け取った招待コードを含めてフォームに入力し、**次へ** をクリックします。 ![招待を承諾する](../img/v23-0-2/accept-user-invite-form.png)
6. 完了すると、App が再読み込みされ、ログインページが表示されます。**ログイン** をクリックし、メールアドレスと、作成したばかりのパスワードでログインします。 ![招待を承諾する](../img/v23-0-2/invited-user-login.png)

<div class="sg" markdown>

## デバイスユーザーを追加する { #add-a-device-user }

顔の生体認証でデバイスユーザーを登録します。ユーザーは Trust Stamp で登録を完了し、これによりユーザーの認証方法が設定されます。

1. **デバイスユーザーを開く.** <span class="sg-d">**設定** メニューで **ユーザー** をクリックし、**デバイスユーザー** タブのままにします。</span><span class="sg-p">**管理** タブで **ユーザー** をタップします。</span>
2. **ユーザーを追加.** **ユーザーを追加** を<span class="sg-d">クリック</span><span class="sg-p">タップ</span>します。
3. **顔認証を選ぶ.** <span class="sg-d">**顔認証で登録** を選択します。</span><span class="sg-p">**顔認証による登録** をタップします。</span>
4. **詳細を入力.** ユーザーのメールアドレス、名、姓、組織名を入力します。 <span class="sg-d">**登録** をクリックします。</span><span class="sg-p">**登録リンクを送信** をタップします。</span>
5. **招待が送信されます.** App に、招待を送信したことが表示されます。ユーザーに、24 時間有効なリンクを記載したメールが届きます。
6. **Trust Stamp での登録.** ユーザーはリンクを開き、ブラウザーで Trust Stamp の登録を完了します。その後、ユーザーがデバイスユーザーの一覧に表示されます。

</div>
<script type="application/json" class="sg-data">
{"screens": [
  {"nav": "Users", "title": "ユーザー", "body": [{"t": "text", "text": "ユーザーを管理します。", "muted": true}, {"t": "tabs", "items": ["デバイスユーザー", "チームメンバー"], "on": 0}, {"t": "field", "placeholder": "名前またはメールアドレスで検索"}, {"t": "buttons", "items": [{"label": "ユーザーを追加", "primary": true}]}], "phone": {"title": "管理", "body": [{"t": "text", "text": "ユーザーと権限", "muted": true}, {"t": "rows", "items": [{"label": "ユーザー", "hl": true}, {"label": "ロール"}]}, {"t": "text", "text": "ワークスペース", "muted": true}, {"t": "rows", "items": [{"label": "組織"}]}]}},
  {"nav": "Users", "title": "ユーザー", "body": [{"t": "text", "text": "ユーザーを管理します。", "muted": true}, {"t": "tabs", "items": ["デバイスユーザー", "チームメンバー"], "on": 0}, {"t": "field", "placeholder": "名前またはメールアドレスで検索"}, {"t": "buttons", "items": [{"label": "ユーザーを追加", "primary": true, "hl": true}]}], "phone": {"crumb": "管理", "body": [{"t": "tabs", "items": ["デバイスユーザー", "チームメンバー"], "on": 0}, {"t": "field", "placeholder": "名前またはメールアドレスで検索"}, {"t": "buttons", "items": [{"label": "ユーザーを追加", "primary": true, "hl": true}]}]}},
  {"nav": "Users", "title": "ユーザー", "body": [{"t": "text", "text": "ユーザーを管理します。", "muted": true}, {"t": "tabs", "items": ["デバイスユーザー", "チームメンバー"], "on": 0}, {"t": "field", "placeholder": "名前またはメールアドレスで検索"}, {"t": "buttons", "items": [{"label": "ユーザーを追加", "primary": true}]}], "dialog": {"title": "新しいデバイスユーザーを追加", "body": [{"t": "rows", "items": [{"label": "顔認証で登録", "hl": true}, {"label": "ユーザー名とパスワードで登録"}]}]}, "phone": {"crumb": "管理", "dialog": null, "body": [{"t": "tabs", "items": ["デバイスユーザー", "チームメンバー"], "on": 0}, {"t": "rows", "items": [{"label": "顔認証による登録", "hl": true}, {"label": "ユーザー名とパスワード"}]}]}},
  {"nav": "Users", "title": "ユーザー", "body": [{"t": "text", "text": "ユーザーを管理します。", "muted": true}, {"t": "tabs", "items": ["デバイスユーザー", "チームメンバー"], "on": 0}, {"t": "field", "placeholder": "名前またはメールアドレスで検索"}, {"t": "buttons", "items": [{"label": "ユーザーを追加", "primary": true}]}], "dialog": {"title": "新しいデバイスユーザーを招待", "body": [{"t": "field", "value": "operator@example.com", "placeholder": "メールアドレス"}, {"t": "field", "value": "Sam", "placeholder": "名"}, {"t": "field", "value": "Lee", "placeholder": "姓"}, {"t": "field", "value": "Assembly floor", "placeholder": "組織名"}], "actions": [{"label": "キャンセル"}, {"label": "登録", "primary": true, "hl": true}]}, "phone": {"crumb": "ユーザー", "title": "顔認証による登録", "dialog": null, "body": [{"t": "field", "value": "operator@example.com", "placeholder": "メールアドレス"}, {"t": "field", "value": "Sam", "placeholder": "名"}, {"t": "field", "value": "Lee", "placeholder": "姓"}, {"t": "field", "value": "Assembly floor", "placeholder": "組織名"}, {"t": "buttons", "items": [{"label": "登録リンクを送信", "primary": true, "hl": true}]}]}},
  {"nav": "Users", "title": "ユーザー", "body": [{"t": "text", "text": "ユーザーを管理します。", "muted": true}, {"t": "tabs", "items": ["デバイスユーザー", "チームメンバー"], "on": 0}, {"t": "field", "placeholder": "名前またはメールアドレスで検索"}, {"t": "buttons", "items": [{"label": "ユーザーを追加", "primary": true}]}], "dialog": {"title": "招待を送信しました", "body": [{"t": "text", "text": "operator@example.com を招待しました。メールで通知が送信されます。", "hl": true}]}, "phone": {"crumb": "ユーザー", "title": "顔認証による登録", "dialog": null, "body": [{"t": "text", "text": "登録リンクを送信しました", "hl": true}]}},
  {"nav": "Users", "title": "ユーザー", "body": [{"t": "tabs", "items": ["デバイスユーザー", "チームメンバー"], "on": 0}, {"t": "text", "text": "有効 1", "muted": true}, {"t": "rows", "chevron": false, "items": [{"label": "Sam Lee", "value": "operator@example.com", "hl": true}]}], "phone": {"crumb": "管理", "body": [{"t": "tabs", "items": ["デバイスユーザー", "チームメンバー"], "on": 0}, {"t": "rows", "items": [{"label": "Sam Lee", "value": "operator@example.com", "hl": true}]}]}}
]}
</script>

### 生体認証でデバイスユーザーを追加する { #add-a-device-user-with-biometrics }

App での手順は、上のガイドにあります。 開始する前に、Scurid App を開き、オンボーディング時に作成したパスフレーズでログインします。

動画: Scurid Appliance を使った生体認証の一連のデモ。

<div class="scurid-embed">
<iframe src="https://www.youtube-nocookie.com/embed/CWp6hvJYSiU" title="End to end demo of Biometrics Authentication with Scurid Appliance" loading="lazy" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

![デバイスユーザーの登録](../img/v23-0-2/login.png)

![デバイスユーザーの登録](../img/v26-1-3/ja/users-device-dark.png#only-dark) ![デバイスユーザーの登録](../img/v26-1-3/ja/users-device-light.png#only-light)

![デバイスユーザーの登録](../img/v26-1-3/ja/user-add-options-dark.png#only-dark) ![デバイスユーザーの登録](../img/v26-1-3/ja/user-add-options-light.png#only-light)

![デバイスユーザーの登録](../img/v26-1-3/ja/user-add-biometric-dark.png#only-dark) ![デバイスユーザーの登録](../img/v26-1-3/ja/user-add-biometric-light.png#only-light)

その後、ユーザーが Trust Stamp の登録を完了します:

1. 指定したメールアドレスに招待が届きます。 ![デバイスユーザーの登録](../img/v26-1-2/devuserfifteen.png).
2. メールに記載されたリンクを開き、`Continue` をクリックします。 ![デバイスユーザーの登録](../img/v26-1-2/devusersixteen.png).
3. `Accept` をクリックして利用規約に同意します。 ![デバイスユーザーの登録](../img/v26-1-2/devuserseventeen.png).
4. Web カメラへのアクセスを許可します。 ![デバイスユーザーの登録](../img/v26-1-2/devusereighteen.png).
5. ポータルがユーザーの顔の生体情報を取得することを許可します。 ![デバイスユーザーの登録](../img/v26-1-2/devusertwenty.png).
6. 確認メッセージが表示されます。 ![デバイスユーザーの登録](../img/v26-1-2/devusertwentyone.png).
7. ユーザーがデバイスユーザーの一覧に表示されるようになります。

### ユーザー名とパスワードでデバイスユーザーを追加する { #add-a-device-user-with-username-and-password }
1. Scurid App を開き、オンボーディング時に作成したパスフレーズでログインします。 ![オンボーディングプロセス](../img/v23-0-2/login.png)
2. **設定**、**ユーザー** の順にクリックし、**デバイスユーザー** タブのままにします。 ![オンボーディングプロセス](../img/v26-1-3/ja/users-device-dark.png#only-dark) ![オンボーディングプロセス](../img/v26-1-3/ja/users-device-light.png#only-light)
3. **ユーザーを追加** ボタンをクリックすると、ポップアップボックスが表示されます。
4. **ユーザー名とパスワードで登録** を選択します。 ![デバイスユーザーの登録](../img/v26-1-3/ja/user-add-options-dark.png#only-dark) ![デバイスユーザーの登録](../img/v26-1-3/ja/user-add-options-light.png#only-light)
5. ユーザーのメールアドレス、名、姓、ユーザー名、パスワードを入力し、**登録** をクリックします ![デバイスユーザーの登録](../img/v26-1-3/ja/user-add-credentials-dark.png#only-dark) ![デバイスユーザーの登録](../img/v26-1-3/ja/user-add-credentials-light.png#only-light)
6. 確認メッセージが表示され、ユーザーが登録されます。 ![デバイスユーザーの登録](../img/v26-1-2/devuserfour.png)
7. 新しく追加したユーザーが一覧に表示されます。 ![デバイスユーザーの登録](../img/v26-1-2/devuserfive.png)

## デバイスユーザーのパスワードをリセットする { #reset-password-of-a-device-user }
### ユーザー名とパスワードを使うデバイスユーザーのパスワードをリセットする { #reset-password-of-a-device-user-with-username-and-password }
1. Scurid App を開き、オンボーディング時に作成したパスフレーズでログインします。 ![デバイスユーザーのパスワードリセット](../img/v23-0-2/login.png)
2. **ユーザー** をクリックします。 ![デバイスユーザーのパスワードリセット](../img/v26-1-3/ja/users-device-dark.png#only-dark) ![デバイスユーザーのパスワードリセット](../img/v26-1-3/ja/users-device-light.png#only-light)
3. 登録済みユーザーの一覧からユーザーを選択します。
4. **パスワードをリセット** をクリックします。 ![デバイスユーザーのパスワードリセット](../img/v26-1-2/devusersix.png)
5. **コードを送信** をクリックします。 ![デバイスユーザーのパスワードリセット](../img/v26-1-2/devuserseven.png)
6. ユーザーの登録済みメールアドレスにコードが届きます。
7. パスワードリセットフォームに新しいパスワードと受け取ったコードを入力し、**パスワードを更新** ボタンをクリックします。 ![デバイスユーザーのパスワードリセット](../img/v26-1-2/devusernine.png)
8. パスワードがリセットされました。

## デバイスユーザーを削除する { #delete-a-device-user }
1. Scurid App を開き、オンボーディング時に作成したパスフレーズでログインします。 ![デバイスユーザーの削除](../img/v23-0-2/login.png)
2. **ユーザー** をクリックします。 ![デバイスユーザーの削除](../img/v26-1-3/ja/users-device-dark.png#only-dark) ![デバイスユーザーの削除](../img/v26-1-3/ja/users-device-light.png#only-light)
3. 登録済みユーザーの一覧からユーザーを選択します。
4. 右上にある削除アイコンをクリックします。 ![デバイスユーザーの削除](../img/v26-1-2/devuserten.png)
5. **確認** ボタンをクリックします。 ![デバイスユーザーの削除](../img/v26-1-2/devusereleven.png)
6. ユーザーが削除されました。

## デバイスにユーザーを割り当てる { #assign-user-to-a-device }
1. Scurid App を開き、オンボーディング時に作成したパスフレーズでログインします。 ![デバイスユーザーの割り当て](../img/v23-0-2/login.png)
2. **エージェント** をクリックし、ユーザーを追加するエージェントを選択します。エージェントを選択するには、エージェントのモーダルをクリックします。 ![デバイスユーザーの割り当て](../img/v26-1-3/ja/agents-card-dark.png#only-dark) ![デバイスユーザーの割り当て](../img/v26-1-3/ja/agents-card-light.png#only-light).
3. **ユーザーアクセス** タブをクリックします。 ![デバイスユーザーの割り当て](../img/v26-1-3/ja/agent-user-access-dark.png#only-dark) ![デバイスユーザーの割り当て](../img/v26-1-3/ja/agent-user-access-light.png#only-light).
4. **ユーザーアクセス** セクションに、利用可能なユーザーの一覧が表示されます。
5. 対象ユーザーの右端にある追加アイコンをクリックします。 ![デバイスユーザーの割り当て](../img/v26-1-2/devusertwentyfour.png).
6. ユーザーがデバイスに追加されました。 ![デバイスユーザーの割り当て](../img/v26-1-2/devusertwentyfive.png).
