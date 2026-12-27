---
hide:
  - navigation
  - toc
---

<div class="sg" markdown>

# Scurid の SSH 機能 { #ssh-feature-in-scurid }

Scurid App のエージェントページから、デバイスの SSH ターミナルを開きます。

1. **エージェントを開く.** **エージェント** で承認済みのエージェントを開きます。オンラインであることを確認します。エージェントページには、最後に接続した日時が表示されます。
2. **SSH を開始.** エージェントのヘッダーにある SSH アイコンをクリックします。App が SSH 接続を開始し、現在の状態を示すダイアログが開きます。
3. **ターミナルを使う.** 状態が **接続済み** になると、ダイアログ内にターミナルが開きます。
4. **ダイアログを隠す.** **非表示** をクリックすると、SSH 接続を維持したままダイアログを閉じます。SSH アイコンをクリックすると、ターミナルが再び開きます。
5. **切断する.** SSH 接続を閉じるには、**切断** をクリックします。

</div>
<script type="application/json" class="sg-data">
{"phone": false, "screens": [
  {"nav": "Agents", "title": "エージェント", "body": [
    {"t": "chips", "items": ["承認済み: 3", "保留中: 0", "失効済み: 0"], "on": 0},
    {"t": "cards", "items": [
      {"name": "Line 01 Rover", "sub": "Assembly floor", "hl": true},
      {"name": "Inspection arm", "sub": "Assembly floor"},
      {"name": "Ground station", "sub": "Test site"}]}]},
  {"nav": "Agents", "crumb": "エージェント", "title": "Line 01 Rover", "status": "承認済み", "body": [
    {"t": "buttons", "items": [{"label": "未接続", "hl": true}]},
    {"t": "tabs", "items": ["概要", "一般情報", "ログ", "ファイル"], "on": 0}]},
  {"nav": "Agents", "crumb": "エージェント", "title": "Line 01 Rover", "status": "承認済み", "body": [
    {"t": "buttons", "items": [{"label": "接続済み"}]},
    {"t": "tabs", "items": ["概要", "一般情報", "ログ", "ファイル"], "on": 0}],
   "dialog": {"title": "SSH · Line 01 Rover", "body": [
     {"t": "text", "text": "SSHターミナル - Line 01 Rover   ·   フォントサイズ: 16", "muted": true},
     {"t": "text", "text": "ターミナルを開いています...", "mono": true, "hl": true}],
    "actions": [{"label": "非表示"}, {"label": "ステータスを確認"}, {"label": "切断"}]}},
  {"nav": "Agents", "crumb": "エージェント", "title": "Line 01 Rover", "status": "承認済み", "body": [
    {"t": "buttons", "items": [{"label": "接続済み"}]},
    {"t": "tabs", "items": ["概要", "一般情報", "ログ", "ファイル"], "on": 0}],
   "dialog": {"title": "SSH · Line 01 Rover", "body": [
     {"t": "text", "text": "ターミナルを開いています...", "mono": true},
     {"t": "text", "text": "「非表示」では接続が維持されます。「切断」すると接続を閉じます。", "muted": true}],
    "actions": [{"label": "非表示", "hl": true}, {"label": "ステータスを確認"}, {"label": "切断"}]}},
  {"nav": "Agents", "crumb": "エージェント", "title": "Line 01 Rover", "status": "承認済み", "body": [
    {"t": "buttons", "items": [{"label": "接続済み"}]},
    {"t": "tabs", "items": ["概要", "一般情報", "ログ", "ファイル"], "on": 0}],
   "dialog": {"title": "SSH · Line 01 Rover", "body": [
     {"t": "text", "text": "ターミナルを開いています...", "mono": true},
     {"t": "text", "text": "「非表示」では接続が維持されます。「切断」すると接続を閉じます。", "muted": true}],
    "actions": [{"label": "非表示"}, {"label": "ステータスを確認"}, {"label": "切断", "hl": true}]}}
]}
</script>

Scurid には、エージェントから直接開始できる SSH 機能が組み込まれています。この機能は Scurid ネイティブのもので、サードパーティとの連携に依存しないため、安全でスムーズに利用できます。


!!! info "接続と認証の詳細"
    - ポートは動的に管理されるため、どのポートが選ばれるかをユーザーが気にする必要はありません。Scurid App が自動的に処理し、シームレスに接続します。
    - SSH アクセスの認証は、Scurid App に現在ログインしているユーザーに基づいて行われます。
    - エージェントと Scurid Server の間の認証は、Scurid Identity と、エージェントが生成した SSH 鍵ペアによって管理されます。これにより、認可され承認されたエージェントだけが SSH 接続を確立できます。

## SSH の状態遷移 { #ssh-state-flow }
SSH ダイアログと、SSH アイコンの横のラベルに、SSH 接続の状態が表示されます。

### 開始時 { #when-started }

| 状態 | 意味 |
|---|---|
| **ステータスを確認中** | App は、接続する前に現在のトンネルを確認します。 |
| **SSHを要求中** | App は、Scurid Server にトンネルをリクエストします。 |
| **エージェントを待機中** | App は、エージェントがトンネルを開くのを待ちます。 |
| **接続中** | App は、SSH ゲートウェイに接続します。 |
| **認証中** | SSH 接続を認証しています。 |
| **ターミナルを開いています** | ターミナルのシェルを開いています。 |
| **接続済み** | ターミナルが開いています。 |

App が接続している間、ダイアログには、状態と、その状態が続いている秒数が表示されます。

### 停止時 { #when-stopping }
- **切断中**: App は、Scurid Server が切断を確認するのを待ちます。
- **切断済み**: SSH 接続が閉じられました。

### 接続に失敗した場合 { #when-the-connection-fails }
状態は **接続失敗** または **タイムアウト** になります。**ステータスを確認**、**再試行** の順にクリックします。

### 接続する前 { #before-you-connect }
この App から接続を開始する前は、Scurid Server がエージェントのトンネルについて報告する状態がラベルに表示されます: **未接続**、**リクエスト済み**、**開始中**、**トンネル準備完了**、**終了中**、**切断済み**、**接続失敗**。

- **リクエスト済み**: エージェントが SSH 接続の開始リクエストを受け取ったことを示します。
- **開始中**: Scurid Server とエージェントの間で、ポートの決定とリバース SSH のセットアップのためのネゴシエーションが始まります。
- **トンネル準備完了**: サーバー上のトンネルの準備ができています。**接続** をクリックして、ターミナルを開きます。
- **終了中**: ユーザーが SSH 接続の終了を要求すると、内部のワークフローと状態更新によって終了処理が開始されます。

## セキュリティと制御 { #security-and-control }
SSH リクエストはユーザーがエージェントから開始しますが、サーバーとのリバース SSH 接続を確立するのはエージェントです。この方式では、デバイスの IP がインターネット上に公開されることがないため、完全な制御とセキュリティが確保されます。

## SSH トンネルを開始する方法 { #how-to-start-an-ssh-tunnel }
手順は、このページ上部のガイドにあります。

![page4](../img/v26-1-3/ja/agents-card-dark.png#only-dark) ![page4](../img/v26-1-3/ja/agents-card-light.png#only-light)

![page5](../img/v25-1-2-x/img5.png)

![page6](../img/v25-1-2-x/img6.png)

![page7](../img/v25-1-2-x/img7.png)

SSH アイコンは、承認済みのエージェントにのみ表示されます。

App が接続している間、またはターミナルが開いている間は、ダイアログに **非表示** ボタンがあります。**非表示** では接続が維持されるため、SSH 接続を閉じずに、エージェントカードを閉じたり開き直したりできます。**切断** をクリックすると、接続を閉じます。

## 追加の設定と通知 { #additional-configuration-and-notifications }

### 通知 { #notification }
- ベルの通知アイコンをクリックすると、SSH トンネルの状態に関するライブ通知を確認できます。サイドバーが開き、すべての接続状態がリアルタイムで更新されます。 ![page7](../img/v25-1-2-x/img8.png)

### 文字サイズの調整 { #text-size-adjustment }
* 組み込みの SSH ターミナルでは、文字サイズを拡大または縮小できます。
* SSH ウィンドウ上部のパネルを使用します ![page7](../img/v25-1-2-x/img9.png)

## SSH 接続のトラブルシューティング { #troubleshooting-ssh-connections }
- SSH の確立に時間がかかる場合、エージェントが利用できない、エージェントがオフラインである、ネットワーク接続が不安定である、といった原因が考えられます。
- **切断** をクリックし、接続をやり直してください。
