# API の概要 { #api-overview }

Scurid の API は、Protocol Buffers で定義された gRPC サービスです。Edge Agent はデバイス上のソフトウェア向けにローカル API を公開し、Scurid Server は App とエージェントが使用する API を公開します。

ソフトウェアがデバイス上で動作し、アイデンティティ、署名、またはデータの送信手段を必要とする場合は、エージェントのローカル API を使用します。デバイスの外部からエージェント、アイデンティティ、データを管理するツールを構築する場合は、サーバー API を使用します。

## エンドポイント { #endpoints }

| API | アドレス | トランスポート | 認証 |
|---|---|---|---|
| エージェントのローカル API | デバイス上の `localhost:4040` | TLS なしの gRPC | なし |
| サーバー API | `<server host>:443` | gRPC over TLS | `authorization` メタデータキーに設定したトークン。[認証](authentication.md)を参照 |

サーバーの TLS 証明書は Scurid CA によって発行されます。検証するには、クライアントに Scurid CA 証明書が必要です。Scurid App の **Settings > General** にある **Scurid CA certificate** の行からダウンロードしてください。接続には、サーバー証明書に記載されているホスト名または IP アドレスを使用します。[サーバー設定ファイル](../reference/server-config.md)を参照してください。

どちらの API も、標準の gRPC ステータスコードを返します。[エラー](errors.md)を参照してください。

## エージェントのローカル API { #agent-local-api }

Edge Agent は、`localhost:4040` で `edgeagentapis.v1.ScuridEdgeAgentAPI` を提供します。アドレスとポートは、`-address` と `-port` の[エージェントフラグ](../agent/flags.md)で変更できます。

| グループ | メソッド |
|---|---|
| アイデンティティ | `CreateDeviceIdentity`, `GetDeviceIdentity`, `RegisterDeviceIdentity`, `DeleteDeviceDID` |
| 署名 | `SignWithIdentity`, `VerifySignature`, `SignBytePayloadWithIdentity`, `VerifyBytePayloadWithIdentity` |
| デバイスデータ | `SendDeviceData`, `SendDeviceDataWithCustomFields` |
| ファイル | `DownloadFiles`, `UploadFiles` |
| エージェント | `GetScuridEdgeAgentVersion`, `GetAgentInfo`, `GetDeviceUsers`, `GetToken` |

ローカル API は gRPC サーバーリフレクションをサポートしているため、[grpcurl](https://github.com/fullstorydev/grpcurl) などのツールで調べることができます。

```shell
# List the services
grpcurl -plaintext localhost:4040 list

# Get the agent version
grpcurl -plaintext localhost:4040 edgeagentapis.v1.ScuridEdgeAgentAPI/GetScuridEdgeAgentVersion
```

すべてのメッセージとフィールドについては、[Scurid Edge Agent リファレンス](grpc/edgeAgent.md)を参照してください。マイクロコントローラーでは、ローカル API の代わりに [MicroScurid-C SDK](grpc/microscurid.md) を使用します。

!!! warning
    ローカル API には認証がありません。このポートに到達できるプロセスであれば、どれでもデバイスのアイデンティティを使用できます。`localhost` のままにしてください。

## サーバー API { #server-api }

Scurid Server は、ポート 443 で gRPC サービスを提供します。

| サービス | 用途 | リファレンス |
|---|---|---|
| `auth.v1.Auth` | ログイン、トークンの更新・検証・失効 | [Auth](grpc/auth.md) |
| `scuridplatformagentapi.v1.ScuridPlatformAgentAPI` | アイデンティティ、デバイス登録、ファイル転送 | [Platform API](grpc/platformapi.md) |
| `platform.v2.Platform` | エージェントとその構成 | [Platform API v2](grpc/platformapiv2.md) |
| `platform.v2.Subsystems` | ユーザー、ログ、連携、その他のサーバー設定 | [Platform API v2](grpc/platformapiv2.md) |
| `platformInternal.AgentManagement` および関連サービス | Edge Agent がサーバーに対して行う呼び出し | [Platform Internal](grpc/platform-internals.md) |

これらのサービスが共有するメッセージ型については、[Device Context](grpc/deviceContext.md)、[Device Data](grpc/deviceData.md)、[Logs](grpc/logapi.md)、[Certificate](grpc/certificate.md)、[Integration](grpc/integration.md)、[Signature](grpc/signature.md) で説明しています。

ログインと、新しいユーザーやデバイスがトークンを取得する前に行う呼び出しを除き、すべての呼び出しにトークンが必要です。トークンで何ができるかは、そのトークンが属するユーザーの[ロール](../app/user_group_mgmt.md)によって決まります。

デバイスデータは、同じポートで MQTT 経由でも利用できます。[MQTT でデータを受信する](../data/mqtt/index.md)を参照してください。

## クライアントライブラリ { #client-libraries }

!!! note "ドラフト"
    このセクションは作成中です。

## バージョニング { #versioning }

API のバージョンは、`auth.v1` や `platform.v2` のように、Protocol Buffers のパッケージ名の一部になっています。クライアントが呼び出す完全なメソッド名にも、バージョンが含まれます (例: `/auth.v1.Auth/Login`)。

Platform API は、`scuridplatformagentapi.v1` と `platform.v2` の両方のバージョンが同時に提供されます。

v26.1.3.0 以降の Edge Agent は、呼び出しとともに自身のバージョンをサーバーに送信します。それより古いエージェントはセッショントークンを送信せず、限られた猶予期間中のみ受け入れられます。`-agent-require-tokens` と `-agent-token-deadline` の[サーバーフラグ](../server/flags.md)を参照してください。
