# ポート { #ports }

Scurid Server と Edge Agent が使用するネットワークポートです。

すべての接続は、Scurid Server に向けて開かれます。サーバーからエージェントや Scurid App への接続は開かれないため、デバイスにインバウンドポートは必要ありません。

## サーバー { #server }

### インバウンド { #inbound }

| ポート | プロトコル | 接続元 | 用途 | 設定方法 |
|---|---|---|---|---|
| 443 | TCP、TLS | Edge Agent、Scurid App、API クライアント、MQTT サブスクライバー | gRPC API、および同じポート上の MQTT。[ポート 443](#port-443) を参照 | 固定 |
| 8883 | TCP、MQTT over TLS | Edge Agent、Scurid App | SSH セッションの状態やアイデンティティのステータスなどのライブイベント | `-mqtt-listen` |
| 2200 | TCP、SSH | Edge Agent | [デバイスへの SSH 接続](../app/ssh.md)のための、エージェントからのリバース SSH 接続 | `-sshport` |
| 2201 | TCP、SSH | Scurid App | App からデバイスへの SSH セッション | `-multiplexport` |
| 8888 | TCP、TLS | MicroScurid デバイス | マイクロコントローラー向けのアイデンティティの登録と検証 | `-tcp` |
| 8081 | TCP、HTTP | Prometheus | `/metrics` の[サーバーメトリクス](../monitoring.md)。デフォルトでは `localhost` で待ち受けます | [設定ファイル](server-config.md)の `Monitoring` |
| 任意。例: 8322 | TCP、RTSPS | Scurid App、ビデオクライアント | TLS によるビデオ再生。デフォルトではオフ | `-video-rtsps-listen` |
| 任意。例: 8554 | TCP、RTSP | ビデオクライアント | 暗号化なしのビデオ再生。デフォルトではオフ | `-video-rtsp-listen` |

フラグについては、[サーバーフラグ](../server/flags.md)を参照してください。

サーバーは、次のポートでも待ち受けます。サーバーホストの外部からこれらのポートを使用する必要はありません。ファイアウォールでブロックしてください。

| ポート | プロトコル | 備考 |
|---|---|---|
| 8080 | TCP、HTTP | 内部診断用。認証なし |
| 8443 | TCP、HTTPS | 内部診断用 |
| オペレーティングシステムが割り当て | TCP、SSH | SSH 接続を持つエージェントごとに 1 ポート。App は、代わりにポート 2201 経由でエージェントに到達します |

### ポート 443 { #port-443 }

ポート 443 は TLS 接続を受け付け、クライアントが提示する ALPN プロトコルに基づいて各接続をルーティングします。

| ALPN | ルーティング先 | クライアント |
|---|---|---|
| `h2` | gRPC API | Scurid App、Edge Agent、自社の API クライアント |
| `mqtt` | デバイスデータ用の MQTT ブローカー。クライアント証明書が必要です | 自社の MQTT サブスクライバー。[MQTT クライアントを接続する](../data/mqtt/connect-client.md)を参照 |
| `scurid-events` | ライブイベント用の MQTT ブローカー | Scurid コンポーネント |

ALPN を提示しないクライアントは、最初に送信するバイト列に基づいてルーティングされます。HTTP/2 接続は gRPC に、MQTT の `CONNECT` パケットはデバイスデータ用のブローカーに送られます。最小バージョンは TLS 1.2 です。

### アウトバウンド { #outbound }

| 接続先 | ポート | 用途 |
|---|---|---|
| Scurid SSI サービス (`-scuridservice`) | 443 | アイデンティティの登録と、サーバーの TLS 証明書 |
| 設定したシステム | 設定に従う | [hawkBit](../integrate/hawkbit.md) や [ThingWorx](../integration/integration-thingworx.md) などの連携、自社のデータベース、ビデオを配信する RTSP の配信先 |

## Edge Agent { #edge-agent }

### アウトバウンド { #outbound_1 }

| 接続先 | ポート | プロトコル | 用途 |
|---|---|---|---|
| Scurid Server | 443 | TCP、TLS (gRPC) | 登録、ログイン、構成の同期、デバイスデータ、ファイル、ログ。`-spaaddr` で設定します |
| Scurid Server | 8883 | TCP、MQTT over TLS | サーバーからのライブイベント |
| Scurid Server | 2200 | TCP、SSH | リバース SSH 接続。SSH セッションが要求されたときに開かれます。`-sshport` で設定します |
| IP カメラ | 設定に従う | TCP、RTSP または RTSPS | [カメラが接続されている](../video/camera-setup.md)場合のビデオキャプチャ |

### ローカル { #local }

| アドレス | プロトコル | 用途 |
|---|---|---|
| `localhost:4040` | gRPC、TLS なし | デバイス上のソフトウェア向けの、エージェントのローカル API。`-address` と `-port` で設定します |
| `localhost:22` | SSH | デバイス自身の SSH サーバー。エージェントは SSH セッションをここに転送します。`-localssh` で設定します |

ローカル API には認証がありません。ポートに到達できるすべてのホストが信頼できる場合を除き、`-address` は `localhost` のままにしてください。

エージェントには、ネットワークからのインバウンドポートは必要ありません。

フラグについては、[エージェントフラグ](../agent/flags.md)を参照してください。

## ファイアウォールのチェックリスト { #firewall-checklist }

**Scurid Server の前段**

- エージェント、App ユーザー、API クライアント、MQTT サブスクライバーからのインバウンド TCP 443 を許可します。
- エージェントと App ユーザーからのインバウンド TCP 8883 を許可します。
- デバイスへの SSH を使用する場合は、エージェントからのインバウンド TCP 2200 を許可します。
- デバイスへの SSH を使用する場合は、App ユーザーからのインバウンド TCP 2201 を許可します。
- MicroScurid デバイスを使用する場合は、それらからのインバウンド TCP 8888 を許可します。
- ビデオ再生を有効にした場合は、App ユーザーとビデオクライアントから RTSPS ポートへのインバウンドトラフィックを許可します。
- メトリクスポートは、Prometheus サーバーからのみ許可します。
- インバウンド TCP 8080 と 8443 をブロックします。
- その他のインバウンドポートをすべてブロックします。
- Scurid SSI サービスへのアウトバウンド TCP 443 を許可します。

**デバイスのネットワーク**

- Scurid Server へのアウトバウンド TCP 443 と 8883 を許可します。
- デバイスへの SSH を使用する場合は、Scurid Server へのアウトバウンド TCP 2200 を許可します。
- インバウンドルールは不要です。

**App ユーザーのネットワーク**

- Scurid Server へのアウトバウンド TCP 443 と 8883 を許可します。
- デバイスへの SSH を使用する場合は、Scurid Server へのアウトバウンド TCP 2201 を許可します。
- ビデオ再生を有効にした場合は、RTSPS ポートへのアウトバウンドトラフィックを許可します。

サーバーをコンテナーで実行する場合は、同じポートを公開します。例: `-p 443:443 -p 8883:8883 -p 2200:2200 -p 2201:2201`。
