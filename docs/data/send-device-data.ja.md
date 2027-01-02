# デバイスからデータを送信する { #send-data-from-a-device }

デバイスデータを送信するには、Edge Agent のローカル API を呼び出します。エージェントはデータに署名して Scurid Server に転送し、サーバーはそれをデータベースに保存するか、MQTT サブスクライバーに配信します。

## 始める前に { #before-you-begin }

- デバイスに [Edge Agent をインストール](../devices/install-edge-agent.md)し、[承認](../devices/approve-devices.md)します。
- デバイスが送信するデータの[データ構造を定義](schemas.md)します。
- [エージェントのデータの送信先を選択](storage-destinations.md)します。
- エージェントの DID を手元に用意します。DID は Scurid App でエージェントごとに表示されます。

アプリケーションは、デバイス上で gRPC を使ってエージェントと通信します。デフォルトでは、エージェントは `localhost:4040` で待ち受けます。これは `-address` と `-port` の[エージェントフラグ](../agent/flags.md)で変更できます。

## レコードを送信する { #send-a-record }

`ScuridEdgeAgentAPI` サービスの `SendDeviceDataWithCustomFields` を呼び出します。`data` の各要素が 1 行に相当し、JSON オブジェクトを文字列として送信します。

| フィールド | 説明 |
|---|---|
| `agentDID` | このデバイス上のエージェントの DID。 |
| `data` | 1 つ以上の行。各行は文字列に格納した JSON オブジェクトです。 |
| `influxData` | InfluxDB を送信先とする場合のみ: `data` の代わりに `tags` と `fields` を指定します。 |

次の例では、[grpcurl](https://github.com/fullstorydev/grpcurl) を使って 1 行を送信します。

```shell
grpcurl -plaintext -d '{
  "agentDID": "did:scurid:0x0000000000000000000000000000000000000000",
  "data": ["{\"temperature\": 21.5, \"status\": \"ok\"}"]
}' localhost:4040 edgeagentapis.v1.ScuridEdgeAgentAPI/SendDeviceDataWithCustomFields
```

呼び出しが成功すると、次の結果が返されます。

```json
{
  "result": true
}
```

独自のコードから API を呼び出すには、[Edge Agent API](../api/grpc/edgeAgent.md) の定義からクライアントを生成します。

### 行のルール { #rules-for-a-row }

行は、エージェントの[データ構造](schemas.md)に適合している必要があります。

- 1 つの JSON オブジェクトであること。
- `agent_did`、`agent_timestamp`、`agent_signature`、`agent_raw_data` を含まないこと。これらは Scurid が設定します。
- 型付き構造の場合、構造で定義されたフィールドだけを含めることができ、各値はフィールドの型に適合している必要があります。フィールドは省略でき、`null` はすべての型に適合します。ネストされたオブジェクトと配列はサポートされていません。
- フリーフォーム構造の場合、4 つの予約フィールドを含まない JSON オブジェクトであれば受け付けられます。

### InfluxDB に送信する { #send-to-influxdb }

データを InfluxDB に保存するエージェントでは、`data` の代わりに `influxData` を送信します。タグは文字列です。フィールドの値は `intValue`、`doubleValue`、`stringValue`、`boolValue` のいずれかです。

```shell
grpcurl -plaintext -d '{
  "agentDID": "did:scurid:0x0000000000000000000000000000000000000000",
  "influxData": {
    "tags": {"line": "a1"},
    "fields": {"temperature": {"doubleValue": 21.5}}
  }
}' localhost:4040 edgeagentapis.v1.ScuridEdgeAgentAPI/SendDeviceDataWithCustomFields
```

## エージェントによるデータの処理 { #what-the-agent-does-with-it }

その後の処理は、エージェントの送信先によって異なります。

| 送信先 | エージェントの処理 | 呼び出しが返るタイミング |
|---|---|---|
| SQL または NoSQL データベース | エージェントのアイデンティティキーで各行に署名し、サーバーに送信します。サーバーはそれをデータベースに保存します。 | サーバーが応答した後。 |
| MQTT | 各行をデータ構造と照合し、シーケンス番号と取得時刻を持つ[データレコード](mqtt/message-format.md)を作成して署名し、デバイスのディスク上のアウトボックスに書き込みます。その後レコードをアップロードし、サーバーが保存を確認したものから順に削除します。 | 行がディスクに書き込まれた時点。 |

MQTT の場合、1 回の呼び出しに含まれる行は、すべて保存されるか、1 つも保存されないかのどちらかです。

## デバイスがオフラインの場合 { #when-the-device-is-offline }

**MQTT を送信先とする場合。** エージェントはデータを受け付け続けます。レコードはディスク上のアウトボックスで待機し、エージェントやデバイスが再起動しても失われません。接続が回復すると、エージェントはレコードを順番にアップロードし、サーバーはすでに保持しているレコードを破棄します。

送信先を MQTT に設定した後、エージェントが一度はサーバーに接続している必要があります。エージェントはサーバーからデータ構造を受け取り、オフラインでも使用できるように保持します。

**データベースを送信先とする場合。** アウトボックスはありません。エージェントがサーバーに到達できない場合、呼び出しは失敗し、アプリケーション側で行を再送信する必要があります。

## アウトボックスがいっぱいの場合 { #when-the-outbox-is-full }

アウトボックスは、データ構造のバージョンごとに最大 256 MiB を保持します。呼び出しのデータが収まらない場合、エージェントはその呼び出しのデータを一切保存せず、エラーを返します。

| gRPC ステータス | 意味 | 対処方法 |
|---|---|---|
| `RESOURCE_EXHAUSTED` | アウトボックスがいっぱいです。 | データを保持しておき、エージェントが未送信分をアップロードした後に再試行します。 |
| `INVALID_ARGUMENT` | 行がデータ構造に適合していません。メッセージに該当の行とフィールドが示されます。 | 行を修正するか、構造の[新しいバージョンを保存](schemas.md#edit-fields-and-save-a-new-version)してエージェントに割り当てます。 |

エージェントのアウトボックスの使用率は、[データフローを監視する](monitor-data-flow.md)で確認できます。

## 関連項目 { #see-also }

- [データ構造を定義する](schemas.md)
- [データの保存先を選ぶ](storage-destinations.md)
- [MQTT でデータを受信する](mqtt/index.md)
- [Edge Agent API リファレンス](../api/grpc/edgeAgent.md)
