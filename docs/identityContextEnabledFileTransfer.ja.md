Scurid プラットフォームでは、特定のアイデンティティコンテキストを指定して IoT エッジデバイスにファイルを配信できます。これにより、同じデバイス上であっても、特定のアイデンティティに紐づく異なる設定を管理し転送できます。デバイスをサービスとしてさまざまなエンドユーザーと共有するシナリオで、デバイスに独自の機能をもたらします。Scurid Edge Agent は、こうした個別の設定とダウンロードを自動的に処理します。

### 前提条件 { #pre-requisite }
1. デバイス上で Scurid Agent が実行中であること
2. パッケージのダウンロード対象となるアイデンティティが、すでに承認済みであること。  

## ステップ 1 :  Scurid App でファイルをステージングする { #step-1-stage-the-files-via-scurid-app }
1. App にログインし、対象の承認済みアイデンティティに移動します ![承認済みアイデンティティ](img/v26-1-3/identity-general-dark.png#only-dark){ width=800 } ![承認済みアイデンティティ](img/v26-1-3/identity-general-light.png#only-light){ width=800 }
2. コンテキストメニューをクリックしてパスを追加します ![コンテキストメニュー - パスの追加](img/contextMenuAddPath.png){ width=800 }
追加したパスはアイデンティティカードに表示されます  ![コンテキストメニュー - パスの追加](img/approvedIdentityWithPath.png){ width=800 }
3. もう一度コンテキストメニューをクリックし、Upload Package オプションをクリックしてファイルをアップロードしステージングします ![コンテキストメニュー - パスの追加](img/uploadPackage.png){ width=800 }
4. 完了です。

## ステップ 2 :  認可トークンを取得する { #step-2-getting-authorized-token }
1. Scurid Edge Agent は `DownloadFiles` API エンドポイントを公開しており、サーバーから任意のコンテンツをダウンロードできます
2. コンテンツをダウンロードするには、エンドポイントに `authorized token`、`identity`、および任意の `path` を渡します。パスを指定しない場合、コンテンツは `-pkg` フラグで定義されたデフォルトの場所にダウンロードされます

=== "DownloadFiles"

    === "go"
        ```golang
        // getting the token
        conn, err := grpc.Dial(127.0.0.1:4040, grpc.WithInsecure()) // this is a local only call, because agent is running locally on the hardware
	        if err != nil {
		    panic(err)
	    }
        
	    c := scuridEdgeAgentAPI.NewScuridEdgeAgentAPIClient(conn)

        // invoke call to Scurid backend to authenticate and get the token
	    t, err := c.GetToken(context.Background(), &scuridEdgeAgentAPI.GetTokenReq{Username: "did:scurid:0xb1d528b05950687e7ba77F5E6607055E3825A1A3"})
	    if err != nil {
		    log.Errorln(err)
		    return
        }

	    ctx := context.Background()

        // adding token to download the content
	    metadata.AppendToOutgoingContext(ctx, "authorization", t.GetToken())
	    res, err := c.DownloadFiles(ctx, &scuridEdgeAgentAPI.DownloadFilesReq{
		    Identity: did,
		    Path:     downloadPath,
        })

        ```
    === "JavaScript"
        ```javascript
        const path = require('path');
        const PROTO_PATH = path.resolve(__dirname, './lib/edgeagent.proto');
        const caller = require('grpc-caller');
        const client = caller('127.0.0.1:4040', PROTO_PATH, 'ScuridEdgeAgentAPI')
        const CREATE_INDENTITY_RESPONSE = { did: 'did:scurid:0xb1d528b05950687e7ba77F5E6607055E3825A1A3' };

        (async function () {
        const data = { username: CREATE_INDENTITY_RESPONSE.did };
        
        const downloadFilesReq = { identity: CREATE_INDENTITY_RESPONSE.did };
        client.downloadFiles(downloadFilesReq, (downloadFilesErr, downloadFilesRes) => {
        if (downloadFilesErr) console.error(downloadFilesErr)
        console.log(`downloadFilesRes:`, downloadFilesRes);
            });
        })();

        ```
