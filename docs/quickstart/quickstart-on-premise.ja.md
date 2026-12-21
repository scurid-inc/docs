# クイックスタート - オンプレミス { #quickstart-on-premise }

## 概要 { #overview }
このページでは、オンプレミスデプロイで Scurid Platform を使い始める方法を説明します。

!!! info
   
      Scurid プラットフォームは、主に次の 3 つのコンポーネントで構成されます。

      1. Scurid [Edge Agent](https://www.scurid.com/products/edge-agent) と [MicroScurid-C SDK](https://www.scurid.com/products/micro-scurid-c)
      2. Scurid [Server](https://www.scurid.com/products/server)
      3. デスクトップ [App](https://www.scurid.com/products/app)   


??? tip "マネージドデプロイに興味がありますか?"

    マネージドデプロイに興味がある場合は、こちらからリクエストをお送りください [サポート](https://scurid.atlassian.net/servicedesk/customer/portal/){ .md-button }


### ダウンロード { #downloads }

Scurid ソフトウェアコンポーネントの最新バージョンは、[Getting Started](https://www.scurid.com/get-started) からダウンロードできます。

??? info "サービス契約"

    Scurid ソフトウェアをダウンロードすると、[サービス契約](https://www.scurid.com/service-agreement)に同意したことになります

#### Scurid Edge Agent をダウンロードする { #download-scurid-edge-agent }

さまざまなハードウェアと OS プラットフォーム向けのビルドがあります。お使いのプラットフォームに合ったビルドをダウンロードしてください。サポート対象の最新プラットフォームについては、ダウンロードページを確認してください。

#### Scurid App をダウンロードする { #download-scurid-app }

`linux`、`macos`、`windows` プラットフォーム向けのビルドがあります。お使いのプラットフォームに合ったビルドをダウンロードしてください。

#### Scurid Server をダウンロードする { #download-scurid-server }
ダウンロードページから、お使いのプラットフォームに合ったビルドをダウンロードしてください。`linux`、`macos`、`windows` プラットフォーム向けのビルドがあります。

1. config フォルダーを作成し、その中に次の内容で config.yaml ファイルを作成します
    ```yaml
    ServerCert:
     CommonName: example.com # domain name of the server
     Country: DK # country
     Province: Copenhagen # city
     Locality: Copenhagen # city
     Organization: Example ApS # name of the organization
     OrganizationalUnit: Software Team # name of the team
     EmailAddress: info@example.com # email address
     LifetimeDays: 90 # number of days the certificate is valid
     SubjectAlternativeNames:
        - "*.yourcompany.com" # Wildcard domain
     CertStorageDirectory: certs
    Monitoring:
     Port: 8081 # default, used by prometheus
     Address: localhost # default, used by prometheus
    ```
2. ターミナルを開き、ダウンロードした Server バイナリを実行します。ターミナルは閉じないでください
    ```shell
    ./<binary name> -serverconfig config/config.yaml
    ```
=== "linux"
    ```shell
    ./<binary name-linux> -serverconfig config/config.yaml
    ``` 
=== "macos"
    ```shell
    ./<binary name-darwin> -serverconfig config/config.yaml
    ```

=== "windows"
    ```shell
    .\<binary name-windows> -serverconfig config/config.yaml
    ```

## ステップ 2 : Scurid Server と App を起動する { #step-2-launching-scurid-server-and-app }
このステップでは、ユーザーのオンボーディングを完了するために必要なサーバーと各種設定をセットアップします。

1. Scurid App を起動します ![起動](../img/v23-0-2/scurid-launch.png)  
2. Create a new instance を選択し、有効なメールアドレスを入力して、利用規約に同意してサインアップします ![新しいインスタンスの作成](../img/v23-0-2/create-new-instance.png)
3. 上の手順を行うと、メールアドレス確認用のコードがメールで届きます
4. 次の画面で、ニーズに最も合った料金プランを選びます。Scurid は、本番以外の用途向けに無料プランを提供しています。
5. On-Premise を選択し、必要なサーバーアドレス、ポート、および Scurid Server がデータを永続化するストレージディレクトリを入力します ![サーバー設定](../img/v23-0-2/on-premise-server-details.png)
6. User type を選択して next をクリックします ![ユーザータイプ](../img/v23-0-2/select-user-type.png)
7. 国を選択します ![国](../img/v23-0-2/select-country.png)
8. 名前を入力して next をクリックします ![名前](../img/v23-0-2/first-last-name.png)
9. メールで届いたコードを入力して next をクリックします ![コード](../img/v23-0-2/verify-code.png)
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
./scuridedgeagent-linux-xxx -spaaddr 192.168.1.232:443 -syncrate 30s
```
