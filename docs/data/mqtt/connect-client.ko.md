# MQTT 클라이언트 연결 { #connect-an-mqtt-client }

!!! warning "베타"
    v26.1.3 베타 빌드에서 사용할 수 있습니다. 정식 출시 전에 세부 사항이 변경될 수 있습니다.

시스템을 Scurid Server에 연결하여 디바이스 데이터를 수신합니다.

## 시작하기 전에 { #before-you-begin }

Scurid 관리자에게서 다음을 받으세요([구독자 추가](add-subscriber.md) 참조).

- 고객 데이터 주소. 예: `scurid.example.com:443`
- Scurid CA 인증서 `scurid-ca.pem`
- 클라이언트 인증서와 해당 개인 키
- 토픽. 예: `scurid/v1/data/<organization>/#`. 조직이 없는 에이전트의 경우 조직 세그먼트는 `_`입니다.

## 연결 설정 { #connection-settings }

| 설정 | 값 |
|---|---|
| 전송 | TLS 1.2 또는 1.3 |
| 포트 | 서버의 기본 포트. 일반적으로 443 |
| ALPN | `mqtt` |
| 프로토콜 | MQTT 3.1.1 또는 MQTT 5 |
| 인증 | 클라이언트 인증서(상호 TLS). 사용자 이름이나 비밀번호는 사용하지 않습니다 |
| 서버 인증서 | `scurid-ca.pem`으로 검증합니다 |
| 클라이언트 ID | 임의의 값. 서버는 인증서로 클라이언트를 식별합니다 |
| 세션 | 클린 세션(MQTT 3.1.1) 또는 클린 스타트(MQTT 5) |
| 최대 QoS | 1 |

연결은 읽기 전용입니다. 게시는 거부됩니다.

구독자당 하나의 연결만 허용됩니다. 같은 구독자의 인증서로 새로 연결하면 이전 연결을 대체합니다.

영구 MQTT 세션은 필요하지 않습니다. 서버가 스트림별로 위치를 보관하며, 마지막으로 확인 응답한 레코드 다음부터 이어서 전달합니다. [전달 및 보존](delivery-and-retention.md)을 참조하세요.

## 구독 { #subscribe }

QoS 1로 토픽을 구독합니다. `<organization>`을 조직 이름으로, 파일 이름을 실제 파일 이름으로 바꾸세요.

=== "mosquitto_sub"

    ```shell
    mosquitto_sub -h scurid.example.com -p 443 --tls-alpn mqtt \
      --cafile scurid-ca.pem --cert subscriber.crt --key subscriber.key \
      -q 1 -v -t "scurid/v1/data/<organization>/#"
    ```

=== "Python"

    [paho-mqtt](https://pypi.org/project/paho-mqtt/) 2.0 이상 사용(`pip install paho-mqtt`):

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

    [paho.mqtt.golang](https://github.com/eclipse/paho.mqtt.golang) 사용(`go get github.com/eclipse/paho.mqtt.golang`):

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

메시지는 저장하거나 처리한 후에만 확인 응답하세요. 확인 응답하지 않은 레코드는 다시 전송됩니다.

## 사용해 보기 { #try-it-out }

1. 위의 명령으로 `mosquitto_sub`를 시작하고 실행 상태로 둡니다.
2. 에이전트가 구독자에 속한 디바이스에서 [레코드를 전송](../send-device-data.md)합니다.
3. `mosquitto_sub`의 출력을 확인합니다. `-v`를 사용하면 각 메시지가 토픽과 그 뒤의 페이로드로 출력됩니다.

    ```
    scurid/v1/data/<organization>/<agent DID>/<schema alias>/<schema version> {"envelopeVersion":1, ...}
    ```

    구독자의 메시지 형식이 **Protobuf**이면 페이로드가 바이너리이므로 텍스트로 출력되지 않습니다. 테스트하는 동안에는 관리자에게 **JSON** 형식의 구독자를 요청하세요.

4. 관리자에게 Scurid App에서 **Data > Device Data > MQTT delivery**를 열고 해당 구독자를 선택하도록 요청합니다. **Connected**가 표시되고, 레코드가 **Recent data** 아래에 **Delivered** 배지와 함께 나타납니다.

새 구독자는 생성된 이후에 저장된 레코드를 수신합니다. 그 이전에 전송된 레코드는 전달되지 않습니다.

## 문제 해결 { #troubleshooting }

| 증상 | 원인 | 조치 |
|---|---|---|
| TLS 핸드셰이크가 실패하거나 MQTT가 연결되기 전에 연결이 종료됩니다. | 클라이언트 인증서가 전송되지 않았거나, 이 Scurid Server가 발급한 인증서가 아닙니다. | 관리자에게서 받은 인증서와 키를 전달합니다. 인증서를 발급한 서버에 연결하고 있는지 확인합니다. |
| 클라이언트가 서버 인증서를 검증할 수 없다고 보고합니다. | 클라이언트가 Scurid CA를 신뢰하지 않거나, 호스트 이름이 서버 인증서와 일치하지 않습니다. | `scurid-ca.pem`을 CA 파일로 사용합니다. **Customer data address**로 표시된 주소에 연결합니다. |
| 서버가 권한이 없다는 이유로 MQTT 연결을 거부합니다. | 구독자가 비활성화 또는 삭제되었거나, 인증서가 만료 또는 폐기되었습니다. | 관리자에게 App에서 구독자와 해당 **Certificate** 상태를 확인하도록 요청합니다. |
| 구독이 거부됩니다. | 토픽 필터가 `scurid/v1/data/<organization>/` 범위를 벗어났거나(예: `#` 또는 `scurid/v1/data/#`), 공유 구독입니다. | `scurid/v1/data/<organization>/#` 또는 그 하위의 필터를 구독합니다. [MQTT 토픽](../../reference/mqtt-topics.md)을 참조하세요. |
| 연결과 구독은 되었지만 메시지가 도착하지 않습니다. | 구독자가 생성된 이후 구독자의 에이전트가 데이터를 전송하지 않았거나, 필터가 에이전트의 토픽과 일치하지 않습니다. | `scurid/v1/data/<organization>/#`를 구독합니다. 관리자에게 [데이터 흐름 모니터링](../monitor-data-flow.md)을 확인하도록 요청합니다. |
| 같은 레코드가 두 번 이상 도착합니다. | 클라이언트가 연결이 끊기기 전에 레코드를 확인 응답하지 않았습니다. | 모든 메시지를 확인 응답합니다. 에이전트, 스트림, `seq`를 기준으로 중복을 제거합니다. |
| 다른 인스턴스가 시작되면 연결이 끊깁니다. | 두 인스턴스가 같은 구독자를 사용합니다. 새 연결이 이전 연결을 대체합니다. | 구독자당 하나의 연결만 실행하거나, 두 번째 구독자를 요청합니다. |
| 한 스트림의 전달이 큰 레코드에서 멈춥니다(MQTT 5). | 레코드가 클라이언트가 알린 최대 패킷 크기보다 큽니다. | 클라이언트의 최대 패킷 크기를 늘리거나 제거합니다. |
| 게시가 실패합니다. | 연결이 읽기 전용입니다. | 이 연결에서는 게시하지 마세요. |
| 페이로드가 읽을 수 있는 텍스트가 아닙니다. | 구독자의 메시지 형식이 **Protobuf**입니다. | [메시지 형식](message-format.md)에 설명된 대로 디코딩하거나, **JSON** 형식의 구독자를 사용합니다. |

## 참고 항목 { #see-also }

- [메시지 형식](message-format.md)
- [레코드 서명 검증](verify-signatures.md)
- [전달 및 보존](delivery-and-retention.md)
- [MQTT 토픽](../../reference/mqtt-topics.md)
