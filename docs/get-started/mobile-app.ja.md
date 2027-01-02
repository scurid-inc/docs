# iPhone と iPad で Scurid App を使う { #use-the-scurid-app-on-iphone-and-ipad }

!!! note "提供状況"
    iPhone 用 Scurid App は、v26.1.3.0 からデンマーク、ドイツ、日本、韓国で一般提供されています。

    App Store から入手できます: [App Store の Scurid](https://apps.apple.com/jp/app/scurid/id6826872327)。iOS 17.0 以降が必要です。

デスクトップ App で生成した QR コードをスキャンしてモバイル App をサーバーに接続し、既存のアカウントでサインインします。

## 始める前に { #before-you-begin }

- モバイルで使いたいサーバーに接続済みの、デスクトップ版 Scurid App が必要です。
- そのサーバーのユーザーアカウントが必要です。QR コードに含まれるのはサーバーのアドレスとポートだけで、サインインは行われません。
- iPhone または iPad から、デスクトップ App に表示されているサーバーのアドレスとポートに到達できる必要があります。

## 接続用 QR コードを生成する { #generate-the-connection-qr-code }

1. デスクトップ App で **Settings > General** に移動します。
2. **URL** と **Port** に、iPhone または iPad からサーバーに到達するためのアドレスが表示されていることを確認します。
3. **Generate QR code for mobile app** をクリックします。

**Scan this with your Scurid mobile app** というタイトルのダイアログに QR コードが表示されます。スキャンが終わるまで開いたままにしてください。

すでに別のデバイスでモバイル App を使っている場合は、そちらでコードを表示することもできます。**Settings > Server connection** に移動し、**Generate QR code** をタップします。

## コードをスキャンしてサインインする { #scan-the-code-and-sign-in }

1. iPhone または iPad で Scurid App を開きます。
2. サインイン画面で **Change server information** をタップします。
3. **Scan server QR** をタップし、デスクトップ画面のコードをスキャンします。保存済みのコード画像を選ぶこともできます。
4. 入力された **Server address** と **Port** を確認し、続行します。
5. デスクトップと同じ方法で、**Master Passphrase** または **Username & Password** を使ってサインインします。

スキャンに成功すると、App に "Server details filled in. Review them, then continue." と表示されます。

サーバーに招待されていて、まだアカウントを作成していない場合は、サインイン画面で **Accept your invitation** をタップします。続いて表示される **Server Configuration** 画面にも、同じ **Scan server QR** ボタンがあります。

## モバイルでできること { #what-you-can-do-on-mobile }

モバイル App には 4 つのタブがあります。

| タブ | できること |
|---|---|
| **Agents** | エージェントの検索、組織による絞り込み、並べ替えができます。エージェントを開くと、**Overview**、**General info**、**Context**、**Camera**、**Video delivery**、**Identities**、**User Access**、**Organization** とランタイムフラグを確認できます。**Agent actions** を使うと、エージェントの承認、再検証、失効ができます。複数のエージェントを選択して、まとめて承認または失効させることもできます。 |
| **Identities** | 名前またはタグで検索できます。アイデンティティを開くと、詳細の確認、**Store locally** の設定、タグの割り当てができます。複数のアイデンティティを選択して、まとめて承認または失効させることもできます。 |
| **Manage** | **Users**、**Roles**、**Organizations**。 |
| **Settings** | **Server connection** (SSH ポートと接続用 QR コード)、**Identity approval** (**Auto Approve** 設定)、**Server** (負荷とキャパシティ。管理者向け)、**Log out**。 |

![Agents](../img/v26-1-3/ios-agents-dark.png#only-dark){ width=150 }![Agents](../img/v26-1-3/ios-agents-light.png#only-light){ width=150 }
![Identities](../img/v26-1-3/ios-identities-dark.png#only-dark){ width=150 }![Identities](../img/v26-1-3/ios-identities-light.png#only-light){ width=150 }
![Manage](../img/v26-1-3/ios-manage-dark.png#only-dark){ width=150 }![Manage](../img/v26-1-3/ios-manage-light.png#only-light){ width=150 }
![Settings](../img/v26-1-3/ios-settings-dark.png#only-dark){ width=150 }![Settings](../img/v26-1-3/ios-settings-light.png#only-light){ width=150 }

モバイル App には、サーバーからの通知も表示されます。

**Settings > Server connection** では、サーバーの URL、ポート、トークンの有効期限は読み取り専用です。別のサーバーに接続するには、ログアウトしてから、サインイン画面で **Change server information** をタップします。

## トラブルシューティング { #troubleshooting }

| メッセージ | 対処方法 |
|---|---|
| "This QR code does not contain valid Scurid server details. Your entries have not changed." | コードが Scurid の接続用コードでないか、アドレスまたはポートが有効ではありません。デスクトップ App の **Settings > General** から新しいコードを生成してください。 |
| "QR scanning could not open. Try again or enter your server details manually." | もう一度試すか、**Server address** と **Port** を手動で入力してください。デスクトップの **Settings > General** に表示されている **URL** と **Port** を使います。 |
| "No data available to generate QR code." (デスクトップ) | デスクトップ App に、コードに含める接続情報がありません。**Settings > General** の **URL** と **Port** を確認してください。 |

スキャンはできるのにサインインできない場合は、iPhone または iPad からコード内のアドレスに到達できることを確認してください。デスクトップ App が `localhost` に接続している状態で生成したコードは、そのコンピューターでしか使えません。
