---
hide:
  - navigation
  - toc
---

<div class="sg" markdown>

# アイデンティティを作成して登録する { #create-and-register-an-identity }

デバイスが生成して登録したアイデンティティを、一緒に送信されたデバイスコンテキストを確認したうえで承認します。

1. **保留中を表示.** デバイスがアイデンティティを登録したら (下のステップ 1 と 2)、**アイデンティティ** に移動して **保留中** を選択します。
2. **アイデンティティを開く.** 保留中のアイデンティティを<span class="sg-d">クリック</span><span class="sg-p">タップ</span>して開きます。
3. **コンテキストを確認.** **コンテキスト** を開き、アイデンティティに添付されたデバイスコンテキストを確認します。
4. **アイデンティティを承認.** <span class="sg-d">**承認** をクリックします。</span><span class="sg-p">**アイデンティティの操作**、**承認** の順にタップします。</span>
5. **もう一度探す.** **アイデンティティ** に戻り、**承認済み** を選択します。アイデンティティが承認済みリストに表示されます。

</div>
<script type="application/json" class="sg-data">
{"screens": [
  {"nav": "Identities", "title": "アイデンティティ", "body": [
    {"t": "chips", "items": ["承認済み: 2", "保留中: 1", "拒否済み: 0"], "on": 0, "hl": 1},
    {"t": "cards", "items": [
      {"name": "rover-camera", "sub": "did:scurid:0x3F2a91c7…b81D4"},
      {"name": "rover-imu", "sub": "did:scurid:0x8Ac40d1E…7c2F9"}]}],
   "phone": {"body": [
    {"t": "chips", "items": ["保留中 1", "承認済み 2"], "on": 1, "hl": 0},
    {"t": "cards", "items": [
      {"name": "0x3F2a91c7…b81D4", "sub": "エージェント 0x7b3E90aC…41f2D · 承認済み"},
      {"name": "0x8Ac40d1E…7c2F9", "sub": "エージェント 0x7b3E90aC…41f2D · 承認済み"}]}]}},
  {"nav": "Identities", "title": "アイデンティティ", "body": [
    {"t": "chips", "items": ["承認済み: 2", "保留中: 1", "拒否済み: 0"], "on": 1},
    {"t": "cards", "items": [
      {"name": "rasp4-demo-id", "sub": "did:scurid:0xe8051e21…098b0", "hl": true}]}],
   "phone": {"body": [
    {"t": "chips", "items": ["保留中 1", "承認済み 2"], "on": 0},
    {"t": "cards", "items": [
      {"name": "0xe8051e21…098b0", "sub": "エージェント 0x7b3E90aC…41f2D · 保留中", "hl": true}]}]}},
  {"nav": "Identities", "crumb": "アイデンティティ", "title": "rasp4-demo-id", "status": "保留中", "body": [
    {"t": "tabs", "items": ["一般情報", "コンテキスト", "追加情報"], "on": 1, "hl": 1},
    {"t": "text", "text": "macAddresses"},
    {"t": "table", "mono": false, "head": ["mtu", "name"], "rows": [["1500", "eth0"]]}],
   "phone": {"title": "アイデンティティ", "body": [
    {"t": "rows", "items": [{"label": "アイデンティティの操作"}]},
    {"t": "rows", "items": [{"label": "一般情報"}, {"label": "コンテキスト", "hl": true}, {"label": "追加情報"}]}]}},
  {"nav": "Identities", "crumb": "アイデンティティ", "title": "rasp4-demo-id", "status": "保留中", "body": [
    {"t": "buttons", "items": [{"label": "拒否"}, {"label": "承認", "primary": true, "hl": true}]},
    {"t": "tabs", "items": ["一般情報", "コンテキスト", "追加情報"], "on": 1},
    {"t": "text", "text": "macAddresses"},
    {"t": "table", "mono": false, "head": ["mtu", "name"], "rows": [["1500", "eth0"]]}],
   "phone": {"crumb": "アイデンティティ   /   アイデンティティ", "title": "アイデンティティの操作", "status": "", "body": [
    {"t": "rows", "chevron": false, "items": [{"label": "承認", "hl": true}, {"label": "拒否"}]}]}},
  {"nav": "Identities", "title": "アイデンティティ", "body": [
    {"t": "chips", "items": ["承認済み: 3", "保留中: 0", "拒否済み: 0"], "on": 0, "hl": 0},
    {"t": "cards", "items": [
      {"name": "rasp4-demo-id", "sub": "did:scurid:0xe8051e21…098b0"},
      {"name": "rover-camera", "sub": "did:scurid:0x3F2a91c7…b81D4"},
      {"name": "rover-imu", "sub": "did:scurid:0x8Ac40d1E…7c2F9"}]}],
   "phone": {"body": [
    {"t": "chips", "items": ["保留中 0", "承認済み 3"], "on": 1, "hl": 1},
    {"t": "cards", "items": [
      {"name": "0xe8051e21…098b0", "sub": "エージェント 0x7b3E90aC…41f2D · 承認済み"},
      {"name": "0x3F2a91c7…b81D4", "sub": "エージェント 0x7b3E90aC…41f2D · 承認済み"}]}]}}
]}
</script>

このチュートリアルでは、API を使ったデバイスアイデンティティの生成と登録、および Scurid Platform App での承認について、概要を簡単に説明します。

## ステップ 1. アイデンティティを生成する { #step-1-generate-an-identity }

Edge Agent はデバイス上で直接実行する必要があり、IoT ソフトウェアから利用できる gRPC ベースの API を公開します。各エージェントが生成したアイデンティティを登録し監視するには、Scurid バックエンドがどこで稼働しているかをエージェントに指定する必要があります。

Scurid バックエンドのデプロイ先に応じて、アドレスを渡す必要があります

=== "On-Premise"

    Scurid バックエンドをお客様のインフラストラクチャにデプロイし管理している場合。
    === "linux"
        ```shell
        ./scuridedgeagent-xxx-xxx --spaaddr my-server-address:443
        ``` 

    === "macos"
        ```shell
        ./scuridedgeagent-xxx-xxx --spaaddr my-server-address:443
        ```

    === "windows"
        ```shell
        ./scuridedgeagent-xxx-xxx --spaaddr my-server-address:443
        ```

=== "Managed"

    Scurid バックエンドを Scurid がお客様に代わってデプロイし管理している場合。
    === "linux"
        ```shell
        ./scuridedgeagent-xxx-xxx --spaaddr managed-demo.scurid.cloud:50050
        ``` 

    === "macos"
        ```shell
        ./scuridedgeagent-xxx-xxx --spaaddr managed-demo.scurid.cloud:50050
        ```

    === "windows"
        ```shell
        .\scuridedgeagent-xxx-xxx --spaaddr managed-demo.scurid.cloud:50050
        ```
エージェントは一連のローカル gRPC API を公開します。この API は 10 以上の言語向けにコンパイルできます。以下は、いくつかのプログラミング言語での例です

=== "Go"

    ```golang
    
    c := api.NewScuridEdgeAgentAPIClient(conn)
	res, err := c.CreateDeviceIdentity(context.Background(), &api.CreateDeviceIdentityReq{})
    ```

=== "Python"

    ```python
    
    def createidentitydemo():
    try:
        ireq = edgeagent_pb2.CreateDeviceIdentityReq()
        req = stub.CreateDeviceIdentity(ireq)
    except grpc.RpcError as e:
        print(f'failed setting: {e.details}')
    else:
        print(req)

    ```

=== "Javascript"

    ```js
    
    (async function () {
    const response = await GRPCService.runService('CreateDeviceIdentity');
    console.log(`CreateDeviceIdentity:response=`, response);
    })();

    ```

アイデンティティを生成すると、`did:scurid:0xe8051e21cBaD5E4BdcaA86D20d06DF2667E098b0` のような公開鍵が得られ、あるコンテキストにおけるデバイスを一意に識別します。 

## ステップ 2. アイデンティティ登録リクエストを送信する { #step-2-send-identity-registration-request }

`RegisterDeviceIdentity` API を使うと、デバイスの IoT ソフトウェアから、上のステップで生成した新しいアイデンティティを Scurid バックエンドサーバーに送信できます


=== "Go"

    ```golang
    
    c := api.NewScuridEdgeAgentAPIClient(conn)
    res, err := c.RegisterDeviceIdentity(context.Background(), &api.RegisterDeviceIdentityReq{
		Did:           "did:scurid:0xe8051e21cBaD5E4BdcaA86D20d06DF2667E098b0",
		UnixTime:      time.Now().Unix(),
		DeviceName:    "rasp4-demo-id",
		DeviceContext: nil,
	})
    ```

=== "Python"

    サンプルは近日公開予定です。

=== "Javascript"

    ```js
    
    const GRPCService = require('./lib/grpc-service');
    const moment = require('moment');
    const CREATE_INDENTITY_RESPONSE = { did: 'did:scurid:0xe8051e21cBaD5E4BdcaA86D20d06DF2667E098b0' };
    const DEVICE_NAME = 'rasp4-demo-id';

    (async function () {
    const response = await GRPCService.runService('RegisterDeviceIdentity', {
    did: CREATE_INDENTITY_RESPONSE.did,
    unixTime: moment().unix() * 1000,
    deviceName: DEVICE_NAME,
    deviceContext: {}
    });
    console.log(`RegisterDeviceIdentity:response=`, response);
    })();

    ```

## ステップ 3. 保留中のアイデンティティを確認する { #step-3-review-pending-identity }
手順は、このページ上部のガイドにあります。

![保留中のアイデンティティ](img/v26-1-3/ja/identities-pending-dark.png#only-dark){ width=800 } ![保留中のアイデンティティ](img/v26-1-3/ja/identities-pending-light.png#only-light){ width=800 }

![承認済みアイデンティティ](img/v26-1-3/ja/identities-approved-dark.png#only-dark){ width=800 } ![承認済みアイデンティティ](img/v26-1-3/ja/identities-approved-light.png#only-light){ width=800 }

アイデンティティとともに記録されたデバイスコンテキストはハッシュ化され、各アイデンティティに紐づけられて、アイデンティティの起源情報となります。

![承認済み ID のデバイスコンテキスト](img/v26-1-3/ja/identity-context-dark.png#only-dark){ width=800 } ![承認済み ID のデバイスコンテキスト](img/v26-1-3/ja/identity-context-light.png#only-light){ width=800 }

承認されるとアイデンティティのワークフローは完了し、IoT プラットフォームや分析プラットフォームなど、さまざまなプラットフォームで利用できるようになります。
