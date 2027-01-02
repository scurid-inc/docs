このページでは、PTC の IIoT プラットフォームである ThingWorx の標準の認証・認可メカニズムに対して、Scurid がどのように連携し、機能を追加し、サポートするかを説明します。

Scurid の分散型デジタルアイデンティティと ThingWorx の連携は簡単で、外部プラグインのインポートや、ThingWorx 用の拡張機能の作成は一切必要ありません。

!!! tip "置き換えは不要"
    Scurid の連携は、ThingWorx の標準的な動作を取り除いて置き換えるものではありません。ThingWorx の既存のデジタルアイデンティティメカニズムに、セキュリティレイヤーとして追加されます。

## 主な特長 { #key-highlights }
* 新しいデバイスのオンボーディングにかかる時間を大幅に短縮します。 
* 手間も設定もほとんどかけずに、セキュリティを確保します。
* 「中間者」攻撃の経路を低減または排除します。
* Application Key をエッジデバイスに配布するために独自の仕組み (`bash` スクリプトなど) を構築している場合に、固定の認証情報を使用する必要がなくなります。 
* ThingWorx の主要な認証メカニズムである [Application Key](https://support.ptc.com/help/thingworx/platform/r9/en/index.html#page/ThingWorx/Help/Composer/Security/ApplicationKeys/ApplicationKeys.html) をエッジデバイスに配布するための手作業をなくします。
* Scurid は ThingWorx 内でアクセス権や権限を作成・割り当てしません。そのため、これらの新しいユーザーとアプリケーションキーにどのアクセス権を割り当てるかを、完全に制御できます。
* すべての通信は TLS 経由で行われます。


## 対象範囲と用途 { #scope-and-use }

この連携は、次のようなユーザーを対象としています。

* ThingWorx IIoT Platform をすでに導入している、または導入を計画している。
* `ThingWorx Edge Java SDK` や `ThingWorx Edge C SDK` などの ThingWorx の Edge SDK を使用して、IoT エッジデバイスに接続し、データを収集している。この連携は、`Python` で書かれた REST ベースのコネクターなど、独自のコネクターを使用している場合にも対応します。 
* ThingWorx Server でデバイスを識別・認証するために、ThingWorx ベースの `Application Keys` を作成し、IoT エッジデバイスに配布している。

## 前提条件 { #pre-requisites }

* 稼働中の ThingWorx Server があり、次のものを準備していること。
  * ThingWorx Server とポートの情報。例: `https://localhost:443/Thingworx`
  * ThingWorx で次のエンティティを作成するのに十分な権限を持つ、作成済みの `Application Key`
    * [Things](https://support.ptc.com/help/thingworx/platform/r9/en/index.html#page/ThingWorx/Help/Composer/Things/Things.html)
    * [User](https://support.ptc.com/help/thingworx/platform/r9/en/index.html#page/ThingWorx/Help/Composer/Security/Users/Users.html)
    * [Application Key](https://support.ptc.com/help/thingworx/platform/r9/en/index.html#page/ThingWorx/Help/Composer/Security/ApplicationKeys/ApplicationKeys.html)
* Scurid のインストールとオンボーディングが完了していること。[クイックスタート](../quickstart/quickstart-on-premise.md)ガイドを参照してください。

## Scurid のデジタルアイデンティティで ThingWorx を有効にする { #enabling-thingworx-with-scurids-digital-identity }

### ステップ 1: Scurid に ThingWorx サーバーの情報を設定する { #step-1-configure-thingworx-server-information-in-scurid }
ローカルにインストールした Scurid App に、サーバーアドレス (ポートを含む) と Application Key を入力します。Scurid はこれを使って REST API 接続を確立し、Scurid で新しいデバイスアイデンティティが承認されたときに User と Application Key を作成します。

### ステップ 2: Scurid Edge Agent をインストールして実行する { #step-2-install-and-run-scurid-edge-agent }
Scurid Edge Agent は、さまざまなエッジプラットフォームで動作するように設計された小さなクライアントです。Scurid Edge Agent を実行し、接続先として Scurid Server を指定します。

```shell
$ ./scuridedgeagent-linux-arm7 -spaaddr <scuridServerAddress>:443
```

次に、Scurid App でエージェントを開き、**Integrations** タブで ThingWorx をオンにします。

!!! note
    以前のバージョンのエージェントでは、`-twxreg` フラグで ThingWorx を有効にしていました。このフラグは削除されました。現在は、App からエージェントごとに ThingWorx を有効にします。

Scurid Edge Agent は、次のタスクを自動的に実行します。

   1. デバイス上に新しいデジタルアイデンティティウォレットを作成します。 
   2. 新しい分散型デジタルアイデンティティを作成します。
   3. 秘密鍵を暗号化してデバイスに保存します。 
   4. 必要なデバイスコンテキストを収集します。デバイスコンテキストは、次のようなさまざまなハードウェア情報で構成されます。
      1. OS と RAM に関する情報
      2. MAC アドレスなど 
      3. このデバイスコンテキストは、手順 2 で作成した公開鍵とまとめて Scurid App に送信されます。これは `Home > Agents > Pending` で確認できます。 ![参照](../img/pendingagent_twx.png)
        a. Pending のアイデンティティをクリックすると、Public ID が表示されます。 ![参照](../img/pendingagent_publicid_twx.png)  
        b. `Device Context` に切り替えると、ハードウェア情報が表示されます。 ![参照](../img/pendingagent_dc_twx.png)
      4. Scurid Edge Agent は、Scurid App でユーザーが承認するのを待ちます。
   5. エージェントのアイデンティティを承認するには、`Home > Agents > Pending > Click on the Pending Agent > Click Approve` に進みます。 ![参照](../img/approvedagent_twx.png). 

      エージェント (デバイス) のアイデンティティを承認すると、次のイベントが自動的に実行されます。

      * Scurid にアイデンティティを登録すると、Scurid SSI Service のもとで、Scurid がホストする分散型台帳上のトランザクションが実行されます。
      * Scurid Edge Agent からのリクエスト、そのデバイスコンテキスト、タイムスタンプに署名することで、承認署名が生成されます。
      * 続いて、Scurid Server が ThingWorx に次のリクエストを送信します。
        * Scurid Edge Agent の公開鍵 (Public ID) を使用して、新しい User を作成する ![参照](../img/twx-usercreation.png)
        * 前の手順のユーザーを参照する、新しい Application Key を作成する ![参照](../img/applicationkey_twx.png)
   6. `Parent identity` からの承認キー。Parent identity は、Scurid スタックをインストールしたときに自動的に作成される、ユーザー自身のアイデンティティです。 
   7. エージェント自身のアイデンティティと、承認日などのその他のコンテキスト情報。 

### ステップ 3: エッジで ThingWorx の Application Key にアクセスする { #step-3-access-thingworx-application-key-on-the-edge }

最後に、Scurid Server は `Approval Signature` と ThingWorx の `Application Key` をパッケージ化し、IoT エッジデバイス上で動作している Scurid Edge Agent に送信します。これにより、デバイスのデジタルアイデンティティのオンボーディングと、ThingWorx の `Application Key` のデバイスへの転送が完了し、このデバイス上で動作する ThingWorx Edge SDK ソフトウェアから Application Key を使用できるようになります。
