# クイックスタート - マネージドデプロイ向け { #quickstart-for-managed-deployment }

## 概要 { #overview }
このページでは、マネージドデプロイで Scurid Platform を使い始める方法を説明します。

!!! note "マネージドインスタンスの設定内容についてお困りですか?"

    こちらからリクエストをお送りください [サポート](https://scurid.atlassian.net/servicedesk/customer/portal/){ .md-button }

!!! info
   
      Scurid プラットフォームは、主に次の 3 つのコンポーネントで構成されます。

      1. Scurid [Edge Agent](https://www.scurid.com/products/edge-agent) と [MicroScurid-C SDK](https://www.scurid.com/products/micro-scurid-c)
      2. Scurid [Server](https://www.scurid.com/products/server)
      3. デスクトップ [App](https://www.scurid.com/products/app)   



### ダウンロード { #downloads }
Scurid ソフトウェアコンポーネントの最新バージョンは、[Getting Started](https://www.scurid.com/get-started) からダウンロードできます。

??? info "サービス契約"

    Scurid ソフトウェアをダウンロードすると、[サービス契約](https://www.scurid.com/service-agreement)に同意したことになります

#### Scurid Edge Agent をダウンロードする { #download-scurid-edge-agent }

さまざまなハードウェアと OS プラットフォーム向けのビルドがあります。お使いのプラットフォームに合ったビルドをダウンロードしてください。サポート対象の最新プラットフォームについては、ダウンロードページを確認してください。

#### Scurid App をダウンロードする { #download-scurid-app }

`linux`、`macos`、`windows` プラットフォーム向けのビルドがあります。お使いのプラットフォームに合ったビルドをダウンロードしてください。


## ステップ 2 : Scurid App を起動する { #step-2-launching-scurid-app }
このステップでは、ユーザーのオンボーディングを完了するために必要なアカウントと関連する設定をセットアップします。

1. Scurid App を起動します ![起動](../img/v23-0-2/scurid-launch.png)  
2. Create a new instance を選択し、有効なメールアドレスを入力して、利用規約に同意してサインアップします ![新しいインスタンスの作成](../img/v23-0-2/create-new-instance.png)
3. 上の手順を行うと、メールアドレス確認用のコードがメールで届きます
4. 次の画面で、ニーズに最も合った料金プランを選びます。Scurid は、本番以外の用途向けに無料プランを提供しています。
5. ドロップダウンから `Managed` を選択し、Scurid から受け取ったサーバーアドレスとポートの情報を入力します ![サーバー設定](../img/v23-0-2/managed-server.png)
6. User type を選択して next をクリックします ![ユーザータイプ](../img/v23-0-2/select-user-type.png)
7. 国を選択します ![国](../img/v23-0-2/select-country.png)
8. 名前を入力して next をクリックします ![名前](../img/v23-0-2/first-last-name.png)
9. メールで届いたコードを入力して続行します ![コード](../img/v23-0-2/verify-code.png)
10. 13 文字のマスターパスフレーズを作成して next をクリックします ![パスフレーズ](../img/v23-0-2/master-passphrase.png)
11. CockroachDB の Managed Serverless (PoC や小規模プロジェクトに最適) を標準でサポートしています。独自の CockroachDB インスタンスに接続することも、このステップをスキップして後で設定することもできます。 ![cockroachdb](../img/v23-0-2/db-setup.png)


これで完了です。エージェントをデプロイし、それを使って新しいアイデンティティを作成する準備ができました。


## ステップ 3 : IoT ハードウェアに Scurid Edge Agent をデプロイする { #step-3-deploying-scurid-edge-agent-on-your-iot-hardware }

エージェントは単一のバイナリで、目的のプラットフォームでサービスとして実行するように簡単に設定できます。完全に自己完結したバイナリであり、追加の要素は必要ありません。

`linux` または関連プラットフォームで初めてエージェントをダウンロードする場合は、次のコマンドでバイナリを実行可能にする必要があるかもしれません 

例 : 
```shell
sudo chmod +x scuridedgeagent-linux-arm7 
```

バイナリを実行します。エージェントをサービスとして実行するように設定していない場合は、ターミナルを閉じないでください。

例 :
```shell
./scuridedgeagent-linux-xxx -spaaddr scurid.democompany.com:<port> -syncrate 30s
```
