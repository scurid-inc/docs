# MQTT クライアントを接続する { #connect-an-mqtt-client }

!!! warning "ベータ"
    v26.1.3 ベータビルドで利用できます。詳細は一般提供までに変更される可能性があります。

自社のシステムを Scurid Server に接続し、デバイスデータを受信します。

## 始める前に { #before-you-begin }

Scurid の管理者から次のものを入手します ([サブスクライバーを追加する](add-subscriber.md)を参照)。

- カスタマーデータアドレス。例: `scurid.example.com:443`
- Scurid CA 証明書 `scurid-ca.pem`
- クライアント証明書とその秘密鍵
- トピック。例: `scurid/v1/data/<organization>/#`。組織に属さないエージェントの場合、組織のセグメントは `_` です。

## 接続設定 { #connection-settings }

| 設定 | 値 |
|---|---|
| トランスポート | TLS 1.2 または 1.3 |
| ポート | サーバーのメインポート。通常は 443 |
| ALPN | `mqtt` |
| プロトコル | MQTT 3.1.1 または MQTT 5 |
| 認証 | クライアント証明書 (相互 TLS)。ユーザー名とパスワードは使用しません |
| サーバー証明書 | `scurid-ca.pem` で検証します |
| クライアント ID | 任意。サーバーは証明書でクライアントを識別します |
| セッション | クリーンセッション (MQTT 3.1.1) またはクリーンスタート (MQTT 5) |
| 最大 QoS | 1 |

接続は読み取り専用です。パブリッシュは拒否されます。

サブスクライバーごとに許可される接続は 1 つです。同じサブスクライバーの証明書で新しく接続すると、以前の接続は置き換えられます。

永続的な MQTT セッションは必要ありません。サーバーはストリームごとに位置を保持し、最後に確認応答が返されたレコードの次から配信を続けます。[配信と保持期間](delivery-and-retention.md)を参照してください。

## サブスクライブする { #subscribe }

自分のトピックに QoS 1 でサブスクライブします。`<organization>` は組織名に、ファイル名は実際のファイル名に置き換えてください。

=== "mosquitto_sub"

    ```shell
    mosquitto_sub -h scurid.example.com -p 443 --tls-alpn mqtt \
      --cafile scurid-ca.pem --cert subscriber.crt --key subscriber.key \
      -q 1 -v -t "scurid/v1/data/<organization>/#"
    ```

=== "Python"

    [paho-mqtt](https://pypi.org/project/paho-mqtt/) 2.0 以降を使用します (`pip install paho-mqtt`)。

    ```python
    import ssl

    import paho.mqtt.client as mqtt

    TOPIC = "scurid/v1/data/<organization>/#"

    tls = ssl.create_default_context(cafile="scurid-ca.pem")
    tls.load_cert_chain("subscriber.crt", "subscriber.key")
    tls.set_alpn_protocols(["mqtt"])


    def on_connect(client, userdata, flags, reason_code, properties):
        print("connected:", reason_code)
        client.subscribe(TOPIC, qos=1)


    def on_message(client, userdata, message):
        # Store the record before returning. The client acknowledges
        # the message when this function returns.
        print(message.topic, len(message.payload), "bytes")


    client = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2, protocol=mqtt.MQTTv5)
    client.tls_set_context(tls)
    client.on_connect = on_connect
    client.on_message = on_message
    client.connect("scurid.example.com", 443, clean_start=True)
    client.loop_forever()
    ```

=== "Go"

    [paho.mqtt.golang](https://github.com/eclipse/paho.mqtt.golang) を使用します (`go get github.com/eclipse/paho.mqtt.golang`)。

    ```go
    package main

    import (
    	"crypto/tls"
    	"crypto/x509"
    	"fmt"
    	"log"
    	"os"

    	mqtt "github.com/eclipse/paho.mqtt.golang"
    )

    const topic = "scurid/v1/data/<organization>/#"

    func main() {
    	ca, err := os.ReadFile("scurid-ca.pem")
    	if err != nil {
    		log.Fatal(err)
    	}
    	roots := x509.NewCertPool()
    	if !roots.AppendCertsFromPEM(ca) {
    		log.Fatal("scurid-ca.pem holds no certificate")
    	}
    	cert, err := tls.LoadX509KeyPair("subscriber.crt", "subscriber.key")
    	if err != nil {
    		log.Fatal(err)
    	}

    	opts := mqtt.NewClientOptions().
    		AddBroker("ssl://scurid.example.com:443").
    		SetCleanSession(true).
    		SetTLSConfig(&tls.Config{
    			RootCAs:      roots,
    			Certificates: []tls.Certificate{cert},
    			NextProtos:   []string{"mqtt"},
    			MinVersion:   tls.VersionTLS12,
    		}).
    		SetOnConnectHandler(func(c mqtt.Client) {
    			// Subscribe on every connect, also after a reconnect.
    			t := c.Subscribe(topic, 1, func(_ mqtt.Client, m mqtt.Message) {
    				// Store the record before returning. The client
    				// acknowledges the message when this function returns.
    				fmt.Println(m.Topic(), len(m.Payload()), "bytes")
    			})
    			if t.Wait(); t.Error() != nil {
    				log.Println("subscribe:", t.Error())
    			}
    		})

    	client := mqtt.NewClient(opts)
    	if t := client.Connect(); t.Wait() && t.Error() != nil {
    		log.Fatal(t.Error())
    	}
    	select {} // receive until the process is stopped
    }
    ```

メッセージへの確認応答は、必ず保存または処理を終えてから返してください。確認応答が返されなかったレコードは再送されます。

## 試してみる { #try-it-out }

1. 上記のコマンドで `mosquitto_sub` を起動し、実行したままにします。
2. エージェントがサブスクライバーに割り当てられているデバイスで、[レコードを送信](../send-device-data.md)します。
3. `mosquitto_sub` の出力を確認します。`-v` を指定すると、各メッセージはトピックに続けてペイロードが出力されます。

    ```
    scurid/v1/data/<organization>/<agent DID>/<schema alias>/<schema version> {"envelopeVersion":1, ...}
    ```

    サブスクライバーのメッセージ形式が **Protobuf** の場合、ペイロードはバイナリのため、テキストとしては出力されません。テスト中は、**JSON** 形式のサブスクライバーを管理者に依頼してください。

4. 管理者に依頼して、Scurid App で **Data > Device Data > MQTT delivery** を開き、対象のサブスクライバーを選択してもらいます。**Connected** と表示され、レコードが **Recent data** に **Delivered** のバッジ付きで表示されます。

新しいサブスクライバーは、作成された後に保存されたレコードを受信します。それより前に送信されたレコードは配信されません。

## トラブルシューティング { #troubleshooting }

| 症状 | 原因 | 対処方法 |
|---|---|---|
| TLS ハンドシェイクが失敗する、または MQTT の接続が確立する前に接続が閉じられる。 | クライアント証明書が送信されていないか、この Scurid Server が発行したものではありません。 | 管理者から受け取った証明書と鍵を指定します。それらを発行したサーバーに接続していることを確認します。 |
| クライアントが、サーバー証明書を検証できないと報告する。 | クライアントが Scurid CA を信頼していないか、ホスト名がサーバー証明書と一致していません。 | CA ファイルとして `scurid-ca.pem` を使用します。**Customer data address** に表示されているアドレスに接続します。 |
| サーバーが、認可されていないとして MQTT 接続を拒否する。 | サブスクライバーが無効化または削除されているか、証明書の有効期限が切れているか失効しています。 | App でサブスクライバーとその **Certificate** の状態を確認するよう、管理者に依頼します。 |
| サブスクリプションが拒否される。 | トピックフィルターが `scurid/v1/data/<organization>/` の範囲外 (`#` や `scurid/v1/data/#` など) であるか、共有サブスクリプションです。 | `scurid/v1/data/<organization>/#` またはその配下のフィルターにサブスクライブします。[MQTT トピック](../../reference/mqtt-topics.md)を参照してください。 |
| 接続もサブスクライブもできているが、メッセージが届かない。 | サブスクライバーの作成以降、そのサブスクライバーのエージェントがデータを送信していないか、フィルターがエージェントのトピックに一致していません。 | `scurid/v1/data/<organization>/#` にサブスクライブします。[データフローを監視する](../monitor-data-flow.md)を確認するよう、管理者に依頼します。 |
| 同じレコードが複数回届く。 | クライアントが、切断される前に確認応答を返しませんでした。 | すべてのメッセージに確認応答を返します。エージェント、ストリーム、`seq` を基準に重複を破棄します。 |
| 別のインスタンスが起動すると接続が切れる。 | 両方のインスタンスが同じサブスクライバーを使用しています。新しい接続は以前の接続を置き換えます。 | サブスクライバーごとに接続を 1 つにするか、2 つ目のサブスクライバーを依頼します。 |
| あるストリームの配信が、大きなレコードで止まる (MQTT 5)。 | レコードが、クライアントが通知した最大パケットサイズより大きくなっています。 | クライアントの最大パケットサイズを引き上げるか、制限を外します。 |
| パブリッシュが失敗する。 | 接続は読み取り専用です。 | この接続ではパブリッシュしないでください。 |
| ペイロードが読めるテキストではない。 | サブスクライバーのメッセージ形式が **Protobuf** です。 | [メッセージ形式](message-format.md)の説明に従ってデコードするか、**JSON** 形式のサブスクライバーを使用します。 |

## 関連項目 { #see-also }

- [メッセージ形式](message-format.md)
- [署名を検証する](verify-signatures.md)
- [配信と保持期間](delivery-and-retention.md)
- [MQTT トピック](../../reference/mqtt-topics.md)
