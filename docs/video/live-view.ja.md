# ライブビデオを見る { #watch-live-video }

!!! warning "ベータ"
    v26.1.3 ベータビルドで利用できます。詳細は一般提供までに変更される可能性があります。

App からエージェントのカメラのライブ映像を見ます。App が再生するのは、Scurid Server がエージェントから受信して検証したビデオであり、カメラへの直接接続ではありません。数秒の遅延が生じます。

## 始める前に { #before-you-begin }

- カメラが接続され、**Enable camera capture** と **Forward captured video** の両方がオンになっていること。[カメラを接続する](camera-setup.md)を参照してください。
- Scurid Server が RTSPS リスナーを有効にして実行されていて、お使いのコンピューターからアドバタイズされたアドレスとポートに到達できること。[サーバーフラグ](rtsps-access.md#server-flags)を参照してください。
- カメラが H.264、H.265、または MJPEG を使用していること。

## ライブビューを開始する { #start-live-view }

1. App で **Device Data** を開きます。
2. **Agent** で、カメラを所有するエージェントを選択します。
3. **Live view** タブを開きます。
4. **App playback** に **Available** と表示されていることを確認します。
5. **Play live** をクリックします。

プレーヤーに **Connecting securely…** と表示され、続いて **Secure playback** とライブビデオが表示されます。再生を終了するには **Stop** をクリックします。

サーバーは、5 時間後に再生接続を閉じます。続けるには **Reconnect** をクリックします。

### ライブビューを利用できない場合 { #if-live-view-is-not-available }

| 表示される内容 | 対処方法 |
|---|---|
| **App playback** に **Not serving** と表示され、メッセージ **The server is not currently serving live video.** が表示される | サーバーにこのエージェントの現在のライブビデオがないか、RTSPS リスナーが有効になっていません。エージェントがオンラインであること、キャプチャと転送がオンであること、サーバーフラグが設定されていることを確認します。その後、**Refresh source** をクリックします。 |
| **Live source unavailable** | App がソースを読み込めませんでした。**Refresh source** をクリックします。 |
| **This stream uses an unsupported codec. H.264, H.265 and MJPEG are supported.** | カメラが、再生できないコーデックを送信しています。カメラのコーデックを変更します。 |
| **The server certificate could not be verified. Playback stopped.** | App が、アドバタイズされた RTSPS アドレスで提示された証明書を信頼していません。アドバタイズされたホスト名がサーバー証明書と一致していることを確認します。[サーバーフラグ](rtsps-access.md#server-flags)を参照してください。 |
| **No video arrived. Reconnect to try again.** | **Reconnect** をクリックします。繰り返し発生する場合は、エージェントがビデオの転送を続けていることを確認します。 |
| タブの名前が **Live view · Coming soon!** になっている | この App のビルドには、ライブ再生が含まれていません。 |

**Live view** タブには、次の項目も表示されます。

- **Third-party access**: 別のシステムがこのビデオを取得できるかどうか。[別のシステムにアクセスを許可する](rtsps-access.md)を参照してください。
- **App source · RTSPS**: App が再生に使用するアドレス。
- **Source settings**: 他のシステム向けのアクセス設定を開きます。

## パブリッシャーの状態 { #publisher-status }

**Live view** タブで **Publisher status** をクリックすると、サーバーがこのエージェントのビデオを別の RTSP サーバーにプッシュしているかどうかを確認できます。ダイアログは **Publisher** タブで開き、そこで状態を確認したり、配信先を変更したりできます。

各状態の意味については、[別の RTSP サーバーに配信する](publish.md#publisher-status)を参照してください。
