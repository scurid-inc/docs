# 別のシステムにアクセスを許可する { #give-another-system-access-to-video }

!!! warning "ベータ"
    v26.1.3 ベータビルドで利用できます。詳細は一般提供までに変更される可能性があります。

サードパーティのプレーヤーやレコーダーが、エージェントのビデオを RTSPS で取得できるようにします。相手のシステムは、カメラやデバイスではなく、Scurid Server に接続します。各エージェントには、固定のアドレスを持つライブソースが 1 つあります。

## 始める前に { #before-you-begin }

- カメラが接続され、**Enable camera capture** と **Forward captured video** の両方がオンになっていること。[カメラを接続する](camera-setup.md)を参照してください。
- Scurid Server が、必要なリスナーを有効にして実行されていること。[サーバーフラグ](#server-flags)を参照してください。
- 相手のシステムが、サーバーのアドバタイズされたアドレスとポートに到達でき、RTSP over TCP に対応していること。
- カメラが H.264、H.265、または MJPEG を使用していること。

## RTSPS アドレス { #the-rtsps-address }

1. App で **Agents** を開き、エージェントを選択します。
2. **Video delivery** タブを開きます。
3. **Source access** のままにします。

同じ設定は、**Device Data** の **Live view** タブで **Source settings** をクリックして開くこともできます。

ページには、次の項目が表示されます。

| フィールド | 意味 |
|---|---|
| **App: available** / **App: not serving** | サーバーが、RTSPS リスナーでこのエージェントのライブビデオを提供しているかどうか。 |
| **Third-party: serving** / **Third-party: not serving** | サードパーティアクセスモードがオンで、ライブビデオが利用可能かどうか。 |
| **App RTSPS URL** | ライブソースの RTSPS アドレス。**Not available** は、RTSPS リスナーが有効になっていないことを意味します。 |
| **Third-party URL** | 相手のシステムに伝えるアドレス。サードパーティアクセスモードをオンにすると表示されます。 |

アドレスは、次の形式です。

```text
rtsps://scurid.example.com:8322/agents/<stream-id>/live
```

ストリーム ID は、サーバーがエージェントに対して生成するランダムな識別子です。カメラの再接続や認証情報のローテーションが行われても変わりません。URL にユーザー名やパスワードが含まれることはありません。

**Third-party access** で、モードを 1 つ選択します。

| モード | 接続できるクライアント | アドレス |
|---|---|---|
| **Off** | サードパーティアクセスなし。 | なし |
| **Dedicated credentials** | 生成されたユーザー名とパスワードを提示するクライアント。 | `rtsps://` |
| **Private / VPN** | IP アドレスが、指定した範囲に含まれるクライアント。パスワードなし。 | `rtsp://` |
| **Unrestricted** | RTSP ポートに到達できるすべてのクライアント。パスワードなし。 | `rtsp://` |

## 専用の認証情報でアクセスする { #access-with-dedicated-credentials }

相手のシステムが、自社で管理していないネットワーク経由で接続する場合に、このモードを使用します。RTSPS リスナーが必要です。

1. **Third-party access** で **Dedicated credentials** を選択します。
2. **Enable dedicated access** をクリックします。
3. **Save these credentials** ダイアログで、**Copy username** と **Copy password** をクリックし、両方の値を安全な場所に保管します。
4. **I have saved them** をクリックします。

パスワードが表示されるのは 1 回だけです。後から取得することはできません。紛失した場合は、[認証情報をローテーション](#rotate-credentials)してください。

相手のシステムには、**Third-party URL**、ユーザー名、パスワードの 3 つの値を伝えます。ユーザー名とパスワードは、システムの認証情報フィールドに入力します。URL には含めないでください。サーバーは、URL に認証情報が含まれるリクエストを拒否します。

サーバーは、これらの認証情報を RTSPS でのみ受け付け、RTSP の Basic 認証を使用します。誤ったユーザー名やパスワードを送信した接続は拒否されます。この認証情報は、App のサインインとは別のものです。

FFmpeg がインストールされたコンピューターからアドレスをテストするには、次のコマンドを実行します。

```bash
ffplay -rtsp_transport tcp "rtsps://scurid.example.com:8322/agents/<stream-id>/live"
```

サーバーは、TCP でのみビデオを配信します。UDP トランスポートに設定されたプレーヤーは接続できません。

## IP 範囲で制限する { #restrict-by-ip-range }

相手のシステムが自社のプライベートネットワークまたは VPN 上にあり、認証情報を送信できない場合に、このモードを使用します。平文の RTSP リスナーが必要です。

1. **Third-party access** で **Private / VPN** を選択します。
2. **Allowed client networks · CIDRs** に、クライアントの範囲をカンマ区切りで入力します。例: `10.20.0.0/16, 192.168.5.14/32`。
3. **Save allowed networks** をクリックします。

App に **Source settings saved.** と表示され、**Third-party URL** が `rtsp://` アドレスに変わります。

範囲のルール:

- 1 ～ 64 個の範囲を入力します。
- すべてのエントリを、プレフィックス長を付けた CIDR 形式で記述します。単一のアドレスの場合は、`/32` (IPv4) または `/128` (IPv6) を付けます。
- 各範囲は、ネットワークアドレスの形式で記述します。たとえば、`10.20.3.1/16` ではなく `10.20.0.0/16` を使用します。
- 各範囲は、プライベートまたは VPN のアドレスブロック (`10.0.0.0/8`、`172.16.0.0/12`、`192.168.0.0/16`、`100.64.0.0/10`、`fc00::/7`) に含まれている必要があります。

エントリがルールに違反している場合、App に **The server rejected these settings. Check the values and try again.** と表示されます。

範囲内のクライアントはパスワードなしで接続し、ビデオは暗号化されません。範囲外のクライアントは拒否されます。サーバーは、接続がサーバーに到着した時点の送信元アドレスをチェックするため、NAT やプロキシの背後にあるクライアントは、変換後のアドレスで照合されます。

### 無制限のアクセス { #unrestricted-access }

**Unrestricted** では、RTSP ポートに到達できる誰もが、パスワードもネットワーク制限もなしにストリームを視聴できます。隔離されたネットワークでのみ使用してください。平文の RTSP リスナーが必要です。

1. **Unrestricted** を選択します。
2. **Review unrestricted access** をクリックします。
3. 警告を読み、**I understand · Enable unrestricted access** をクリックします。

### サードパーティアクセスをオフにする { #turn-third-party-access-off }

1. **Off** を選択します。
2. **Save source settings** をクリックします。

App での再生は引き続き機能します。専用の認証情報は削除されます。後で **Dedicated credentials** を再び有効にすると、サーバーは新しいユーザー名とパスワードを生成します。

## 認証情報をローテーションする { #rotate-credentials }

パスワードが漏えいした可能性がある場合や、紛失した場合は、認証情報をローテーションします。

1. **Source access** で **Rotate credentials** をクリックします。このボタンは、保存されているモードが **Dedicated credentials** の場合にのみ表示されます。
2. 確認ダイアログで **Rotate credentials** をクリックします。
3. **Save these credentials** ダイアログの新しいユーザー名とパスワードを保管し、**I have saved them** をクリックします。
4. 相手のシステムを新しい値で更新します。

以前のパスワードは、ただちに使用できなくなります。ストリームの URL は変わりません。

## サーバーフラグ { #server-flags }

ビデオリスナーは、Scurid Server で次のフラグを設定するまでオフになっています。その他のサーバーフラグについては、[サーバーフラグ](../server/flags.md)を参照してください。

| フラグ | 例 | 用途 |
|---|---|---|
| `-video-rtsps-listen` | `:8322` | RTSPS リスナーがバインドするアドレス。App のライブビュー、録画の再生、**Dedicated credentials** に必要です。 |
| `-video-rtsps-advertise` | `scurid.example.com:8322` | App や他のシステムが RTSPS リスナーに到達するために使用する、公開用の `host:port`。 |
| `-video-rtsp-listen` | `:8554` | 平文の RTSP リスナーがバインドするアドレス。**Private / VPN** と **Unrestricted** に必要です。 |
| `-video-rtsp-advertise` | `scurid.example.com:8554` | 平文の RTSP リスナーの公開用 `host:port`。 |
| `-video-rtsp-publish-cidrs` | `203.0.113.0/24` | サーバーが配信できる配信先。[別の RTSP サーバーに配信する](publish.md#allowed-destinations)を参照してください。 |

たとえば、RTSPS リスナーを有効にするには、サーバーの起動コマンドに次のフラグを追加します。

```bash
-video-rtsps-listen :8322 -video-rtsps-advertise scurid.example.com:8322
```

- 各 `listen` フラグは、対応する `advertise` フラグと一緒に設定します。ペアの一方だけが設定されている場合、サーバーは起動しません。
- advertise の値は `host:port` である必要があります。
- RTSPS リスナーは、サーバーの既存の TLS 証明書を使用します。アドバタイズされたホスト名は、クライアントから名前解決でき、証明書と一致している必要があります。
- サーバーは、5 時間後に各再生接続を閉じます。クライアントは再接続する必要があります。

あるモードのリスナーが有効になっていない場合、そのモードの保存は失敗し、App に **The server prerequisites are not met. Refresh the agent and delivery settings.** と表示されます。
