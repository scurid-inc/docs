# Eclipse hawkBit { #eclipse-hawkbit }

Scurid を hawkBit に接続し、承認済みのデバイスが hawkBit のターゲットキーを受け取れるようにします。

## 仕組み { #how-it-works }

[Eclipse hawkBit](https://eclipse.dev/hawkbit/) は、デバイス (hawkBit ではターゲットと呼びます) にソフトウェアアップデートを展開します。各ターゲットは、それぞれ固有のセキュリティトークンで認証します。Scurid がターゲットを作成し、トークンをデバイスに配布するため、トークンを手作業でデバイスにコピーする必要はありません。

1. hawkBit の URL と認証情報を Scurid App に保存します。すると、Scurid Server が hawkBit のターゲットトークン認証を有効にします。
2. エージェントで hawkBit を有効にします。Scurid Server は、hawkBit Management API を通じてそのエージェント用のターゲットを作成します。
3. hawkBit が新しいターゲットのセキュリティトークンを返します。Scurid Server は、それをエージェントとともに保存します。
4. Edge Agent は、次にサーバーと同期したときにトークンを受け取り、デバイスに保存します。

Scurid が作成するターゲットには、次の値が設定されます。

| hawkBit のフィールド | 値 |
|---|---|
| Controller ID | エージェントのアイデンティティ。例: `did:scurid:0x…` |
| Name | エージェントのアイデンティティの `:` を `_` に置き換えたもの |
| Description | `created from scurid platform` |

## 始める前に { #before-you-begin }

- Scurid Server からネットワーク経由で到達できる、稼働中の hawkBit アップデートサーバー。
- ターゲットの作成とシステム構成の変更ができる hawkBit ユーザー。
- Scurid の管理者アカウント。連携設定を保存できるのは管理者だけです。
- [承認済みのエージェント](../devices/approve-devices.md)。

## App で hawkBit を設定する { #configure-hawkbit-in-the-app }

1. Scurid App で **Settings > Integrations** に移動します。
2. **Hawkbit** カードで **Configure** をクリックします。
3. **Hawkbit URL** に、hawkBit サーバーのベース URL を末尾に `/` を付けて入力します。例: `https://hawkbit.example.com/`。
4. hawkBit の **Username** と **Password** を入力します。
5. **Save** をクリックします。

!!! note
    URL の末尾には `/` を付けてください。サーバーは、入力された値の直後に hawkBit API のパスを追加します。

保存すると、Scurid Server は hawkBit の `authentication.targettoken.enabled` を `true` に設定し、ターゲットがセキュリティトークンで認証できるようにします。

## エージェントで hawkBit を有効にする { #enable-hawkbit-for-an-agent }

1. **Agents** に移動し、エージェントを開きます。
2. **Integrations** タブを開きます。
3. **Hawkbit** スイッチをオンにします。

Scurid Server が hawkBit にターゲットを作成し、そのセキュリティトークンを保存します。エージェントは次の同期時にトークンを受け取ります。同期はデフォルトで 10 秒ごとに行われます ([エージェントフラグ](../agent/flags.md)の `-syncrate` を参照)。

## 確認する { #verify }

1. hawkBit Management UI で、ターゲットの一覧を開きます。コントローラー ID がエージェントのアイデンティティであるターゲットが表示されます。
2. デバイスで、エージェントのストアディレクトリ (`-store`、デフォルトは `./store`) にある `config.yaml` を開きます。トークンは、`IntegrationDetails` の下に `HawkbitTargetSecretKey` として保存されています。

    ```yaml
    IntegrationDetails:
      HawkbitTargetSecretKey: <security token>
      IntegrationStatus:
        HawkbitEnabled: true
    ```

これで、デバイス上の hawkBit クライアントは、コントローラー ID とセキュリティトークンを使用して hawkBit に接続できます。

ターゲットが表示されない場合は、URL の末尾が `/` であること、Scurid Server から hawkBit に到達できること、hawkBit ユーザーにターゲットの作成が許可されていることを確認してください。
