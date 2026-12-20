# イベントカタログ { #event-catalogue }

!!! warning "ベータ"
    v26.1.3 ベータビルドで利用できます。詳細は一般提供までに変更される可能性があります。

Scurid Server、Edge Agent、Scurid App が MQTT でやり取りするイベントの一覧です。

!!! warning "内部インターフェース"
    これらのイベントは、Scurid コンポーネントの内部用です。ネットワークトラフィックやログエントリを理解する場合などの参考として掲載しています。連携用のインターフェースではありません。自社のシステムからこのブローカーに接続することはできず、トピックとペイロードはリリース間で変更される可能性があります。自社のシステムでデバイスデータを受信するには、[カスタマーデータ配信](../data/mqtt/index.md)を使用してください。

## 2 つの MQTT インターフェース { #two-mqtt-interfaces }

Scurid Server には、2 つの独立した MQTT インターフェースがあります。

| | カスタマーデータ配信 | 内部イベント |
|---|---|---|
| 利用者 | 自社のシステム | Edge Agent と Scurid App |
| 伝送内容 | デバイスデータのレコード | 制御イベントとステータスイベント |
| プロトコル | MQTT 3.1.1 または 5 over TLS | MQTT 5 over TLS |
| ポート | サーバーのメインポート。通常は 443 | デフォルトは 8883 (`-mqtt-listen`)、およびサーバーのメインポート |
| 認証 | サブスクライバーごとに発行されるクライアント証明書 | ログイン時にエージェントまたは App ユーザーに発行される認証情報 |
| トピック | `scurid/v1/data/…` | `scurid/<tenant>/<domain>/v<N>/…` |
| ドキュメント | [MQTT でデータを受信する](../data/mqtt/index.md) | このページ |

## エンベロープ { #envelope }

すべてのイベントは、同じトピック構成を持ちます。

```
scurid/<tenant>/<domain>/v<N>/<entity>/<event>
```

| セグメント | 値 |
|---|---|
| `<tenant>` | パブリッシャーのテナント: 16 文字以内の短い小文字の名前。 |
| `<domain>`、`v<N>` | イベントの対象と、そのドメインのバージョン。 |
| `<entity>` | イベントが関係する DID。含まれる `%`、`/`、`+`、`#` はパーセントエンコードされます。 |
| `<event>` | イベント名。1 つ以上のセグメントで構成されます。 |

MQTT のペイロードは、Protobuf メッセージとしてのイベントです。イベントは、MQTT 5 向けの CloudEvents バイナリモードを使用します。属性は MQTT 5 のプロパティとして伝送されます。

| MQTT 5 プロパティ | 値 |
|---|---|
| Content Type | `application/protobuf` |
| ユーザープロパティ `specversion` | `1.0` |
| ユーザープロパティ `id` | イベントを識別する ULID。 |
| ユーザープロパティ `source` | `/s/<tenant>` |
| ユーザープロパティ `type` | `com.` に続けて Protobuf メッセージの完全な名前。例: `com.scurid.events.ssh.v1.SshState`。 |

各イベントをパブリッシュするロールは、1 つだけです。誰がパブリッシュおよびサブスクライブできるかは、ブローカーが制御します。

| ロール | アクセスできる範囲 |
|---|---|
| サーバー | すべてのテナントの、すべてのイベント。 |
| エージェント | 自身のテナント内の、自身の DID に関するイベントのみ。 |
| App | 自身のテナントのイベント。サーバーイベントは管理者にのみ届きます。 |

以下の表の**リテイン**は、ブローカーが最新のメッセージを保持することを意味します。そのため、新しいサブスクライバーは現在の状態をすぐに受信します。

## エージェントイベント { #agent-events }

| イベント | トピック | パブリッシャー | サブスクライバー | QoS | リテイン | 説明 |
|---|---|---|---|---|---|---|
| `agent.v1.RuntimeFlags` | `scurid/{tenant_id}/agent/v1/{agent_did}/runtime-flags` | エージェント | サーバー | 1 | いいえ | エージェントのランタイムフラグのスナップショット。フラグの変更後に送信され、再接続時には確認応答があるまで送信されます。 |
| `agent.v1.RuntimeFlagsAck` | `scurid/{tenant_id}/agent/v1/{agent_did}/runtime-flags/ack` | サーバー | エージェント | 1 | いいえ | サーバーがランタイムフラグのスナップショットを保存したことを確認します。 |
| `agent.v1.RuntimeFlagsState` | `scurid/{tenant_id}/agent/v1/{agent_did}/runtime-flags/state` | サーバー | App | 1 | はい | エージェントについて保存されている最新のランタイムフラグ。 |

## アイデンティティイベント { #identity-events }

| イベント | トピック | パブリッシャー | サブスクライバー | QoS | リテイン | 説明 |
|---|---|---|---|---|---|---|
| `identity.v1.IdentityPending` | `scurid/{tenant_id}/identity/v1/{did}/pending` | サーバー | App | 1 | いいえ | デバイスまたはエージェントのアイデンティティが承認を待っています。 |
| `identity.v1.IdentityStatus` | `scurid/{tenant_id}/identity/v1/{did}/status` | サーバー | App | 1 | いいえ | デバイスまたはエージェントのアイデンティティのステータスが変更されたか、そのレコードが削除されました。 |

## ローテーションイベント { #rotation-events }

| イベント | トピック | パブリッシャー | サブスクライバー | QoS | リテイン | 説明 |
|---|---|---|---|---|---|---|
| `did.v1.RotationPolicy` | `scurid/{tenant_id}/did/v1/{did}/rotation-policy` | サーバー | エージェント、App | 1 | はい | エージェントのアイデンティティに適用される、アイデンティティのローテーションポリシー。 |
| `did.v1.RotationReported` | `scurid/{tenant_id}/did/v1/{did}/rotation-reported` | エージェント | サーバー | 1 | いいえ | エージェントが新しいアイデンティティへの切り替えを完了しました。 |
| `did.v1.IdentityRotated` | `scurid/{tenant_id}/did/v1/{did}/rotated` | サーバー | App | 1 | いいえ | エージェントが新しいアイデンティティを使用するようになりました。 |

## SSH イベント { #ssh-events }

| イベント | トピック | パブリッシャー | サブスクライバー | QoS | リテイン | 説明 |
|---|---|---|---|---|---|---|
| `ssh.v1.SshState` | `scurid/{tenant_id}/ssh/v1/{agent_did}/state` | サーバー | エージェント、App | 1 | はい | サーバーがエージェントについて保存している SSH セッションの状態。エージェントは、これに基づいてトンネルを開始または停止します。 |
| `ssh.v1.SshReported` | `scurid/{tenant_id}/ssh/v1/{agent_did}/reported` | エージェント | サーバー | 1 | いいえ | エージェント自身の SSH トンネルのステータスに関する、エージェントからの報告。 |

## カメライベント { #camera-events }

| イベント | トピック | パブリッシャー | サブスクライバー | QoS | リテイン | 説明 |
|---|---|---|---|---|---|---|
| `camera.v1.StreamStarted` | `scurid/{tenant_id}/camera/v1/{agent_did}/stream/started` | エージェント | サーバー | 1 | いいえ | エージェントが、いずれかのカメラのストリーミングを開始しました。 |
| `camera.v1.StreamEnded` | `scurid/{tenant_id}/camera/v1/{agent_did}/stream/ended` | エージェント | サーバー | 1 | いいえ | エージェントが、いずれかのカメラのストリーミングを停止しました。理由が含まれます。 |

## データイベント { #data-events }

| イベント | トピック | パブリッシャー | サブスクライバー | QoS | リテイン | 説明 |
|---|---|---|---|---|---|---|
| `data.v1.FlowAlert` | `scurid/{tenant_id}/data/v1/{agent}/flow-alert` | サーバー | App | 1 | いいえ | エージェントのデバイスデータのストリームに対処が必要になったか、対処が不要になりました。[データフローを監視する](../data/monitor-data-flow.md#alerts)を参照してください。 |

このイベントは、データ配信について報告するものです。デバイスデータのレコード自体は、イベントとしては伝送されません。レコードには[カスタマーデータ配信](../data/mqtt/index.md)が使用されます。

## ログイベント { #log-events }

| イベント | トピック | パブリッシャー | サブスクライバー | QoS | リテイン | 説明 |
|---|---|---|---|---|---|---|
| `logs.v1.AgentlogRequest` | `scurid/{tenant_id}/logs/v1/{did}/agentlog-request` | サーバー | エージェント | 1 | いいえ | 実行中のプロセスのログエントリを送信するよう、エージェントに要求します。 |

## サーバーイベント { #server-events }

サーバーイベントを受信するのは、管理者だけです。

| イベント | トピック | パブリッシャー | サブスクライバー | QoS | リテイン | 説明 |
|---|---|---|---|---|---|---|
| `server.v1.ServerInfo` | `scurid/{tenant_id}/server/v1/{platform}/info` | サーバー | App | 1 | はい | サーバーが動作しているコンピュートと、サーバーのバージョン。 |
| `server.v1.ServerTelemetry` | `scurid/{tenant_id}/server/v1/{platform}/telemetry` | サーバー | App | 0 | はい | サーバーの稼働状況。10 秒ごとに送信されます。 |
| `server.v1.ServerAlert` | `scurid/{tenant_id}/server/v1/{platform}/alert` | サーバー | App | 1 | いいえ | サーバーのしきい値を超えたか、超えた状態が解消されました。 |

## 関連項目 { #see-also }

- [MQTT トピック](mqtt-topics.md) (カスタマーデータ配信用)
- [ポート](ports.md)
