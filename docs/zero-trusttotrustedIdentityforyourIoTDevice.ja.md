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

1. Scurid App の `Identities` > `Pending` リストに移動し、保留中のアイデンティティを確認します 
2. 承認する保留中のアイデンティティを選択します ![保留中のアイデンティティ](img/v26-1-3/identities-pending-dark.png#only-dark){ width=800 } ![保留中のアイデンティティ](img/v26-1-3/identities-pending-light.png#only-light){ width=800 }
3. アイデンティティに添付されたデバイスコンテキストを確認できます。**Approve** をクリックします
4. 承認されたアイデンティティは、承認済みリストで確認できます ![承認済みアイデンティティ](img/v26-1-3/identities-approved-dark.png#only-dark){ width=800 } ![承認済みアイデンティティ](img/v26-1-3/identities-approved-light.png#only-light){ width=800 }
5. アイデンティティとともに記録されたデバイスコンテキストはハッシュ化され、各アイデンティティに紐づけられて、アイデンティティの起源情報となります。 ![承認済み ID のデバイスコンテキスト](img/v26-1-3/identity-context-dark.png#only-dark){ width=800 } ![承認済み ID のデバイスコンテキスト](img/v26-1-3/identity-context-light.png#only-light){ width=800 }

承認されるとアイデンティティのワークフローは完了し、IoT プラットフォームや分析プラットフォームなど、さまざまなプラットフォームで利用できるようになります。
