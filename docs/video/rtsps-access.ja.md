---
hide:
  - navigation
  - toc
---

<div class="sg" markdown>

# 別のシステムにアクセスを許可する { #give-another-system-access-to-video }

サードパーティのプレーヤーやレコーダーが、エージェントのビデオを RTSPS で取得できるようにします。

1. **エージェントを開く.** App で **エージェント** を開き、エージェントを選択します。
2. **映像配信を開く.** <span class="sg-d">**映像配信** タブを開きます。</span><span class="sg-p">**映像配信** をタップします。</span>
3. **アドレスを確認.** **ソースアクセス** のままにします。**アプリ RTSPS URL** は、ライブソースの RTSPS アドレスです。
4. **モードを選ぶ.** **サードパーティアクセス** で **専用の認証情報** を選択します。
5. **アクセスを有効化.** **専用アクセスを有効にする** を<span class="sg-d">クリック</span><span class="sg-p">タップ</span>します。
6. **認証情報を保存.** **この認証情報を保存してください** ダイアログで、**ユーザー名をコピー** と **パスワードをコピー** を<span class="sg-d">クリック</span><span class="sg-p">タップ</span>し、両方の値を安全な場所に保管します。
7. **ダイアログを閉じる.** **保存しました** を<span class="sg-d">クリック</span><span class="sg-p">タップ</span>します。パスワードは一度だけ表示されます。

</div>
<script type="application/json" class="sg-data">
{"screens": [
  {"nav": "Agents", "title": "エージェント", "body": [{"t": "chips", "items": ["承認済み   3", "保留中   0"], "on": 0}, {"t": "cards", "items": [{"name": "Line 01 Rover", "sub": "Assembly floor", "hl": true}, {"name": "Inspection arm", "sub": "Assembly floor"}, {"name": "Ground station", "sub": "Test site"}]}]},
  {"nav": "Agents", "crumb": "エージェント", "title": "Line 01 Rover", "status": "承認済み", "body": [{"t": "tabs", "items": ["概要", "一般情報", "組織", "カメラ", "映像配信"], "on": 0, "hl": 4}], "phone": {"body": [{"t": "rows", "items": [{"label": "概要"}, {"label": "一般情報"}, {"label": "コンテキスト"}]}, {"t": "text", "text": "データとキャプチャ", "muted": true}, {"t": "rows", "items": [{"label": "カメラ"}, {"label": "映像配信", "hl": true}]}]}},
  {"nav": "Agents", "crumb": "エージェント   /   Line 01 Rover", "title": "Line 01 Rover", "status": "承認済み", "body": [{"t": "tabs", "items": ["概要", "一般情報", "組織", "カメラ", "映像配信"], "on": 4}, {"t": "tabs", "items": ["ソースアクセス", "パブリッシャー"], "on": 0, "hl": 0}, {"t": "chips", "items": ["アプリ: 利用可能", "サードパーティ: 配信停止中"], "on": 0}, {"t": "text", "text": "アプリ RTSPS URL", "muted": true}, {"t": "text", "text": "rtsps://scurid.example.com:8322/agents/<stream-id>/live", "mono": true}], "phone": {"crumb": "Line 01 Rover", "title": "映像配信", "status": "", "body": [{"t": "tabs", "items": ["ソースアクセス", "パブリッシャー"], "on": 0, "hl": 0}, {"t": "chips", "items": ["アプリ: 利用可能", "サードパーティ: 配信停止中"], "on": 0}, {"t": "text", "text": "アプリ RTSPS URL", "muted": true}, {"t": "text", "text": "rtsps://scurid.example.com:8322/agents/<stream-id>/live", "mono": true}]}},
  {"nav": "Agents", "crumb": "エージェント   /   Line 01 Rover", "title": "Line 01 Rover", "status": "承認済み", "body": [{"t": "tabs", "items": ["概要", "一般情報", "組織", "カメラ", "映像配信"], "on": 4}, {"t": "tabs", "items": ["ソースアクセス", "パブリッシャー"], "on": 0}, {"t": "text", "text": "サードパーティアクセス"}, {"t": "buttons", "items": [{"label": "オフ", "primary": true}, {"label": "専用の認証情報", "hl": true}, {"label": "プライベート / VPN"}, {"label": "制限なし"}]}, {"t": "buttons", "items": [{"label": "ソース設定を保存", "primary": true}]}], "phone": {"crumb": "Line 01 Rover", "title": "映像配信", "status": "", "body": [{"t": "tabs", "items": ["ソースアクセス", "パブリッシャー"], "on": 0}, {"t": "text", "text": "サードパーティアクセス"}, {"t": "buttons", "items": [{"label": "オフ", "primary": true}, {"label": "専用の認証情報", "hl": true}, {"label": "プライベート / VPN"}, {"label": "制限なし"}]}, {"t": "buttons", "items": [{"label": "ソース設定を保存", "primary": true}]}]}},
  {"nav": "Agents", "crumb": "エージェント   /   Line 01 Rover", "title": "Line 01 Rover", "status": "承認済み", "body": [{"t": "tabs", "items": ["概要", "一般情報", "組織", "カメラ", "映像配信"], "on": 4}, {"t": "tabs", "items": ["ソースアクセス", "パブリッシャー"], "on": 0}, {"t": "text", "text": "サードパーティアクセス"}, {"t": "buttons", "items": [{"label": "オフ"}, {"label": "専用の認証情報", "primary": true}, {"label": "プライベート / VPN"}, {"label": "制限なし"}]}, {"t": "buttons", "items": [{"label": "専用アクセスを有効にする", "primary": true, "hl": true}]}], "phone": {"crumb": "Line 01 Rover", "title": "映像配信", "status": "", "body": [{"t": "tabs", "items": ["ソースアクセス", "パブリッシャー"], "on": 0}, {"t": "text", "text": "サードパーティアクセス"}, {"t": "buttons", "items": [{"label": "オフ"}, {"label": "専用の認証情報", "primary": true}, {"label": "プライベート / VPN"}, {"label": "制限なし"}]}, {"t": "buttons", "items": [{"label": "専用アクセスを有効にする", "primary": true, "hl": true}]}]}},
  {"nav": "Agents", "crumb": "エージェント   /   Line 01 Rover", "title": "Line 01 Rover", "status": "承認済み", "body": [{"t": "tabs", "items": ["概要", "一般情報", "組織", "カメラ", "映像配信"], "on": 4}, {"t": "tabs", "items": ["ソースアクセス", "パブリッシャー"], "on": 0}, {"t": "text", "text": "サードパーティアクセス"}, {"t": "buttons", "items": [{"label": "オフ"}, {"label": "専用の認証情報", "primary": true}, {"label": "プライベート / VPN"}, {"label": "制限なし"}]}, {"t": "buttons", "items": [{"label": "専用アクセスを有効にする", "primary": true}]}], "phone": {"crumb": "Line 01 Rover", "title": "映像配信", "status": "", "body": [{"t": "tabs", "items": ["ソースアクセス", "パブリッシャー"], "on": 0}, {"t": "text", "text": "サードパーティアクセス"}, {"t": "buttons", "items": [{"label": "オフ"}, {"label": "専用の認証情報", "primary": true}, {"label": "プライベート / VPN"}, {"label": "制限なし"}]}, {"t": "buttons", "items": [{"label": "専用アクセスを有効にする", "primary": true}]}]}, "dialog": {"title": "この認証情報を保存してください", "body": [{"t": "rows", "chevron": false, "items": [{"label": "ユーザー名", "value": "viewer-4f2a9c"}, {"label": "パスワード", "value": "sample-password"}]}, {"t": "buttons", "items": [{"label": "ユーザー名をコピー", "hl": true}, {"label": "パスワードをコピー"}]}], "actions": [{"label": "保存しました", "primary": true}]}},
  {"nav": "Agents", "crumb": "エージェント   /   Line 01 Rover", "title": "Line 01 Rover", "status": "承認済み", "body": [{"t": "tabs", "items": ["概要", "一般情報", "組織", "カメラ", "映像配信"], "on": 4}, {"t": "tabs", "items": ["ソースアクセス", "パブリッシャー"], "on": 0}, {"t": "text", "text": "サードパーティアクセス"}, {"t": "buttons", "items": [{"label": "オフ"}, {"label": "専用の認証情報", "primary": true}, {"label": "プライベート / VPN"}, {"label": "制限なし"}]}, {"t": "buttons", "items": [{"label": "専用アクセスを有効にする", "primary": true}]}], "phone": {"crumb": "Line 01 Rover", "title": "映像配信", "status": "", "body": [{"t": "tabs", "items": ["ソースアクセス", "パブリッシャー"], "on": 0}, {"t": "text", "text": "サードパーティアクセス"}, {"t": "buttons", "items": [{"label": "オフ"}, {"label": "専用の認証情報", "primary": true}, {"label": "プライベート / VPN"}, {"label": "制限なし"}]}, {"t": "buttons", "items": [{"label": "専用アクセスを有効にする", "primary": true}]}]}, "dialog": {"title": "この認証情報を保存してください", "body": [{"t": "rows", "chevron": false, "items": [{"label": "ユーザー名", "value": "viewer-4f2a9c"}, {"label": "パスワード", "value": "sample-password"}]}, {"t": "buttons", "items": [{"label": "ユーザー名をコピー"}, {"label": "パスワードをコピー"}]}], "actions": [{"label": "保存しました", "primary": true, "hl": true}]}}
]}
</script>

相手のシステムは、カメラやデバイスではなく、Scurid Server に接続します。各エージェントには、固定のアドレスを持つライブソースが 1 つあります。

## 始める前に { #before-you-begin }

- カメラが接続され、**カメラキャプチャを有効にする** と **キャプチャした映像を転送する** の両方がオンになっていること。[カメラを接続する](camera-setup.md)を参照してください。
- Scurid Server が、必要なリスナーを有効にして実行されていること。[サーバーフラグ](#server-flags)を参照してください。
- 相手のシステムが、サーバーのアドバタイズされたアドレスとポートに到達でき、RTSP over TCP に対応していること。
- カメラが H.264、H.265、または MJPEG を使用していること。

## RTSPS アドレス { #the-rtsps-address }

手順は、このページ上部のガイドにあります。 手順 1 ～ 3 で **ソースアクセス** を開きます。

iPhone と iPad では、**エージェント** タブからエージェントを開き、**映像配信** をタップします。

同じ設定は、**デバイスデータ** の **ライブビュー** タブで **ソース設定** をクリックして開くこともできます。

ページには、次の項目が表示されます。

| フィールド | 意味 |
|---|---|
| **アプリ: 利用可能** / **アプリ: 配信停止中** | サーバーが、RTSPS リスナーでこのエージェントのライブビデオを提供しているかどうか。 |
| **サードパーティ: 配信中** / **サードパーティ: 配信停止中** | サードパーティアクセスモードがオンで、ライブビデオが利用可能かどうか。 |
| **アプリ RTSPS URL** | ライブソースの RTSPS アドレス。**利用不可** は、RTSPS リスナーが有効になっていないことを意味します。 |
| **サードパーティURL** | 相手のシステムに伝えるアドレス。サードパーティアクセスモードをオンにすると表示されます。 |

アドレスは、次の形式です。

```text
rtsps://scurid.example.com:8322/agents/<stream-id>/live
```

ストリーム ID は、サーバーがエージェントに対して生成するランダムな識別子です。カメラの再接続や認証情報のローテーションが行われても変わりません。URL にユーザー名やパスワードが含まれることはありません。

**サードパーティアクセス** で、モードを 1 つ選択します。

| モード | 接続できるクライアント | アドレス |
|---|---|---|
| **オフ** | サードパーティアクセスなし。 | なし |
| **専用の認証情報** | 生成されたユーザー名とパスワードを提示するクライアント。 | `rtsps://` |
| **プライベート / VPN** | IP アドレスが、指定した範囲に含まれるクライアント。パスワードなし。 | `rtsp://` |
| **制限なし** | RTSP ポートに到達できるすべてのクライアント。パスワードなし。 | `rtsp://` |

## 専用の認証情報でアクセスする { #access-with-dedicated-credentials }

相手のシステムが、自社で管理していないネットワーク経由で接続する場合に、このモードを使用します。RTSPS リスナーが必要です。

このページ上部のガイドの手順 4 ～ 7 で、このモードを有効にします。

パスワードが表示されるのは 1 回だけです。後から取得することはできません。紛失した場合は、[認証情報をローテーション](#rotate-credentials)してください。

相手のシステムには、**サードパーティURL**、ユーザー名、パスワードの 3 つの値を伝えます。ユーザー名とパスワードは、システムの認証情報フィールドに入力します。URL には含めないでください。サーバーは、URL に認証情報が含まれるリクエストを拒否します。

サーバーは、これらの認証情報を RTSPS でのみ受け付け、RTSP の Basic 認証を使用します。誤ったユーザー名やパスワードを送信した接続は拒否されます。この認証情報は、App のサインインとは別のものです。

FFmpeg がインストールされたコンピューターからアドレスをテストするには、次のコマンドを実行します。

```bash
ffplay -rtsp_transport tcp "rtsps://scurid.example.com:8322/agents/<stream-id>/live"
```

サーバーは、TCP でのみビデオを配信します。UDP トランスポートに設定されたプレーヤーは接続できません。

## IP 範囲で制限する { #restrict-by-ip-range }

相手のシステムが自社のプライベートネットワークまたは VPN 上にあり、認証情報を送信できない場合に、このモードを使用します。平文の RTSP リスナーが必要です。

1. **サードパーティアクセス** で **プライベート / VPN** を選択します。
2. **許可するクライアントネットワーク · CIDR** に、クライアントの範囲をカンマ区切りで入力します。例: `10.20.0.0/16, 192.168.5.14/32`。
3. **許可するネットワークを保存** をクリックします。

App に **ソース設定を保存しました。** と表示され、**サードパーティURL** が `rtsp://` アドレスに変わります。

範囲のルール:

- 1 ～ 64 個の範囲を入力します。
- すべてのエントリを、プレフィックス長を付けた CIDR 形式で記述します。単一のアドレスの場合は、`/32` (IPv4) または `/128` (IPv6) を付けます。
- 各範囲は、ネットワークアドレスの形式で記述します。たとえば、`10.20.3.1/16` ではなく `10.20.0.0/16` を使用します。
- 各範囲は、プライベートまたは VPN のアドレスブロック (`10.0.0.0/8`、`172.16.0.0/12`、`192.168.0.0/16`、`100.64.0.0/10`、`fc00::/7`) に含まれている必要があります。

エントリがルールに違反している場合、App に **サーバーがこの設定を拒否しました。値を確認して、もう一度お試しください。** と表示されます。

範囲内のクライアントはパスワードなしで接続し、ビデオは暗号化されません。範囲外のクライアントは拒否されます。サーバーは、接続がサーバーに到着した時点の送信元アドレスをチェックするため、NAT やプロキシの背後にあるクライアントは、変換後のアドレスで照合されます。

### 無制限のアクセス { #unrestricted-access }

**制限なし** では、RTSP ポートに到達できる誰もが、パスワードもネットワーク制限もなしにストリームを視聴できます。隔離されたネットワークでのみ使用してください。平文の RTSP リスナーが必要です。

1. **制限なし** を選択します。
2. **制限なしアクセスを確認** をクリックします。
3. 警告を読み、**理解しました · 制限なしアクセスを有効にする** をクリックします。

### サードパーティアクセスをオフにする { #turn-third-party-access-off }

1. **オフ** を選択します。
2. **ソース設定を保存** をクリックします。

App での再生は引き続き機能します。専用の認証情報は削除されます。後で **専用の認証情報** を再び有効にすると、サーバーは新しいユーザー名とパスワードを生成します。

## 認証情報をローテーションする { #rotate-credentials }

パスワードが漏えいした可能性がある場合や、紛失した場合は、認証情報をローテーションします。

1. **ソースアクセス** で **認証情報をローテーション** をクリックします。このボタンは、保存されているモードが **専用の認証情報** の場合にのみ表示されます。
2. 確認ダイアログで **認証情報をローテーション** をクリックします。
3. **この認証情報を保存してください** ダイアログの新しいユーザー名とパスワードを保管し、**保存しました** をクリックします。
4. 相手のシステムを新しい値で更新します。

以前のパスワードは、ただちに使用できなくなります。ストリームの URL は変わりません。

## サーバーフラグ { #server-flags }

ビデオリスナーは、Scurid Server で次のフラグを設定するまでオフになっています。その他のサーバーフラグについては、[サーバーフラグ](../server/flags.md)を参照してください。

| フラグ | 例 | 用途 |
|---|---|---|
| `-video-rtsps-listen` | `:8322` | RTSPS リスナーがバインドするアドレス。App のライブビュー、録画の再生、**専用の認証情報** に必要です。 |
| `-video-rtsps-advertise` | `scurid.example.com:8322` | App や他のシステムが RTSPS リスナーに到達するために使用する、公開用の `host:port`。 |
| `-video-rtsp-listen` | `:8554` | 平文の RTSP リスナーがバインドするアドレス。**プライベート / VPN** と **制限なし** に必要です。 |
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

あるモードのリスナーが有効になっていない場合、そのモードの保存は失敗し、App に **サーバーの前提条件が満たされていません。エージェントと配信設定を更新してください。** と表示されます。
