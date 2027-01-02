---
hide:
  - navigation
  - toc
---

<div class="sg" markdown>

# デバイスにファイルをダウンロードする { #download-files-on-the-device }

Scurid App で承認済みアイデンティティ向けにファイルをステージングし、デバイスが Scurid Edge Agent を通じてダウンロードできるようにします。

1. **アイデンティティを開く.** App にログインし、**アイデンティティ** で承認済みのアイデンティティを開きます。
2. **アップロードダイアログを開く.** アイデンティティのヘッダーにあるアップロードアイコン (**ファイルをアップロード**) をクリックします。
3. **フォルダーを選ぶ.** **エージェントにファイルをアップロード** で **参照** をクリックし、フォルダーを選びます。この場所にあるすべてのファイルがアップロードされます。
4. **ファイルをアップロード.** **アップロード** をクリックします。**アップロード完了** ダイアログで、ファイルがステージングされたことを確認できます。

</div>
<script type="application/json" class="sg-data">
{"phone": false, "screens": [
  {"nav": "Identities", "title": "アイデンティティ", "body": [
    {"t": "chips", "items": ["承認済み: 3", "保留中: 0", "拒否済み: 0"], "on": 0},
    {"t": "cards", "items": [
      {"name": "Line 01 Rover", "hl": true},
      {"name": "Inspection arm"},
      {"name": "Ground station"}]}]},
  {"nav": "Identities", "crumb": "アイデンティティ", "title": "Line 01 Rover", "status": "承認済み", "body": [
    {"t": "buttons", "items": [{"label": "ファイルをアップロード", "hl": true}]},
    {"t": "tabs", "items": ["一般情報", "コンテキスト", "追加情報"], "on": 0},
    {"t": "rows", "chevron": false, "items": [
      {"label": "エージェントバージョン", "value": "v26.1.3.0"},
      {"label": "デバイスパッケージのパス", "value": "不明"}]}]},
  {"nav": "Identities", "crumb": "アイデンティティ", "title": "Line 01 Rover", "status": "承認済み", "body": [
    {"t": "buttons", "items": [{"label": "ファイルをアップロード"}]},
    {"t": "tabs", "items": ["一般情報", "コンテキスト", "追加情報"], "on": 0}],
   "dialog": {"title": "エージェントにファイルをアップロード", "body": [
     {"t": "field", "placeholder": "ファイルの場所"},
     {"t": "buttons", "items": [{"label": "参照", "hl": true}]},
     {"t": "text", "text": "* この場所にあるすべてのファイルがアップロードされます", "muted": true}],
    "actions": [{"label": "アップロード", "primary": true}]}},
  {"nav": "Identities", "crumb": "アイデンティティ", "title": "Line 01 Rover", "status": "承認済み", "body": [
    {"t": "buttons", "items": [{"label": "ファイルをアップロード"}]},
    {"t": "tabs", "items": ["一般情報", "コンテキスト", "追加情報"], "on": 0}],
   "dialog": {"title": "エージェントにファイルをアップロード", "body": [
     {"t": "field", "label": "ファイルの場所", "value": "/home/operator/packages/"},
     {"t": "text", "text": "* この場所にあるすべてのファイルがアップロードされます", "muted": true}],
    "actions": [{"label": "アップロード", "primary": true, "hl": true}]}}
]}
</script>

Scurid プラットフォームでは、特定のアイデンティティコンテキストを指定して IoT エッジデバイスにファイルを配信できます。これにより、同じデバイス上であっても、特定のアイデンティティに紐づく異なる設定を管理し転送できます。デバイスをサービスとしてさまざまなエンドユーザーと共有するシナリオで、デバイスに独自の機能をもたらします。Scurid Edge Agent は、こうした個別の設定とダウンロードを自動的に処理します。

### 前提条件 { #pre-requisite }
1. デバイス上で Scurid Agent が実行中であること
2. パッケージのダウンロード対象となるアイデンティティが、すでに承認済みであること。  

## ステップ 1 :  Scurid App でファイルをステージングする { #step-1-stage-the-files-via-scurid-app }
手順は、このページ上部のガイドにあります。

![承認済みアイデンティティ](img/v26-1-3/ja/identity-general-dark.png#only-dark){ width=800 } ![承認済みアイデンティティ](img/v26-1-3/ja/identity-general-light.png#only-light){ width=800 }

アップロードアイコンは、承認済みのアイデンティティにのみ表示されます。アイデンティティの **一般情報** タブに、その **デバイスパッケージのパス** が表示されます。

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
