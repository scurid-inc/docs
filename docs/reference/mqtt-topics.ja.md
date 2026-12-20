# MQTT トピック { #mqtt-topics }

!!! warning "ベータ"
    v26.1.3 ベータビルドで利用できます。詳細は一般提供までに変更される可能性があります。

カスタマーデータ配信のトピック構成です。接続とサブスクライブの方法については、[MQTT クライアントを接続する](../data/mqtt/connect-client.md)を参照してください。

## カスタマーデータのトピック { #customer-data-topics }

すべてのレコードは、次の構成のトピックにパブリッシュされます。

```
scurid/v1/data/<organization>/<agent DID>/<schema alias>/<schema version>
```

例:

```
scurid/v1/data/acme/did:scurid:0x2c7536E3605D9C16a7a3D7b1898e529396a65c23/ur_demo_jan_2025/1
```

1 つのトピックは、1 つのストリームを伝送します。つまり、1 つのエージェントが、データ構造の 1 つのバージョンについて送信するレコードを、`seq` の順に伝送します。

## トピックのセグメント { #topic-segments }

| セグメント | 値 |
|---|---|
| `scurid/v1/data` | 固定のプレフィックス。 |
| `<organization>` | サブスクライバーの組織。どの組織にも属さないエージェントの場合は `_`。 |
| `<agent DID>` | レコードを生成したエージェントの DID。例: `did:scurid:0x…`。 |
| `<schema alias>` | レコードが従うデータ構造の名前。 |
| `<schema version>` | そのデータ構造のバージョン (数値)。 |

DID またはスキーマエイリアスに `/`、`+`、`#` が含まれる場合、トピックではそれらの文字がそれぞれ `_` に置き換えられます。レコード自体には、変更されていない値が含まれます。

## ワイルドカード { #wildcards }

サブスクライバーは、自身の組織内でのみサブスクライブできます。フィルターは `scurid/v1/data/<organization>/` で始まり、さらに 1 つ以上のレベルを指定する必要があります。

| フィルター | 受信する内容 |
|---|---|
| `scurid/v1/data/<organization>/#` | サブスクライバーが受信を許可されているすべてのレコード。 |
| `scurid/v1/data/<organization>/<agent DID>/#` | 1 つのエージェントのすべてのストリーム。 |
| `scurid/v1/data/<organization>/+/<schema alias>/#` | 1 つのデータ構造。すべてのエージェント、すべてのバージョンが対象です。 |
| `scurid/v1/data/<organization>/<agent DID>/<schema alias>/<schema version>` | 1 つのストリーム。 |

次のフィルターは拒否されます。

| フィルター | 理由 |
|---|---|
| `#` | 組織の外に及びます。 |
| `scurid/v1/data/#` | 他の組織に及びます。 |
| `scurid/v1/data/<organization>` | 組織より下のレベルを指定していません。 |
| `scurid/v1/data/<another organization>/#` | 別の組織に属しています。 |
| `$share/<group>/…` | 共有サブスクリプションは利用できません。 |

フィルターは、サブスクライバーに割り当てられたエージェントの中からのみ選択します。組織の配下で `#` にサブスクライブしても、管理者が割り当てていないエージェントのデータは配信されません。

サブスクライブしていないトピックのレコードは、[保持期間](../data/mqtt/delivery-and-retention.md)の範囲内でサーバー上で待機します。

その他のルール:

| ルール | 値 |
|---|---|
| パブリッシュ | 拒否されます。接続は読み取り専用です。 |
| 最大 QoS | 1 |
| リテインメッセージ | 使用されません。 |

## ユーザープロパティ { #user-properties }

MQTT 5 では、各メッセージに次のユーザープロパティとコンテンツタイプが含まれます。

| プロパティ | 値 |
|---|---|
| `agent` | エージェントの DID (テキスト形式)。 |
| `schema` | スキーマエイリアス。 |
| `schemaVersion` | スキーマバージョン。 |
| `seq` | レコードのシーケンス番号。 |
| `signed` | レコードに署名がある場合は `true`、それ以外の場合は `false`。 |

| サブスクライバーのメッセージ形式 | コンテンツタイプ |
|---|---|
| Protobuf | `application/x-protobuf` |
| JSON | `application/json` |

## 関連項目 { #see-also }

- [メッセージ形式](../data/mqtt/message-format.md)
- [配信と保持期間](../data/mqtt/delivery-and-retention.md)
- [イベントカタログ](events.md) (Scurid コンポーネントがやり取りする内部イベント用)
