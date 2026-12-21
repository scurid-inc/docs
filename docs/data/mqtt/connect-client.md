# Connect an MQTT client

!!! warning "Beta"
    Available in v26.1.3 beta builds. Details can change before general availability.

Connect your system to the Scurid Server and receive device data.

To set up everything from the agent to the first message, follow [Receive your first record](first-record.md).

## Before you begin

Get these from your Scurid administrator (see [Add a subscriber](add-subscriber.md)):

- The customer data address, for example `scurid.example.com:443`
- The Scurid CA certificate, `scurid-ca.pem`
- Your client certificate and its private key
- Your topic, for example `scurid/v1/data/<organization>/#`. For agents without an organization, the organization segment is `_`.

## Connection settings

| Setting | Value |
|---|---|
| Transport | TLS 1.2 or 1.3 |
| Port | The server's main port, usually 443 |
| ALPN | `mqtt` |
| Protocol | MQTT 3.1.1 or MQTT 5 |
| Authentication | Client certificate (mutual TLS). No username or password |
| Server certificate | Verify it against `scurid-ca.pem` |
| Client ID | Any. The server identifies you by your certificate |
| Session | Clean session (MQTT 3.1.1) or clean start (MQTT 5) |
| Maximum QoS | 1 |

The connection is read-only. Publishing is refused.

One connection is allowed per subscriber. A new connection with the same subscriber's certificate replaces the earlier one.

You do not need a persistent MQTT session. The server keeps your position for each stream and continues after the last record you acknowledged. See [Delivery and retention](delivery-and-retention.md).

## Subscribe

Subscribe at QoS 1 to your topic. Replace `<organization>` with your organization name, and `my-system` with the name of your certificate and key files.

=== "mosquitto_sub"

    ```shell
    mosquitto_sub -h scurid.example.com -p 443 --tls-alpn mqtt \
      --cafile scurid-ca.pem --cert my-system.crt --key my-system.key \
      -q 1 -v -t "scurid/v1/data/<organization>/#"
    ```

    `mosquitto_sub` is part of [Mosquitto](https://mosquitto.org/download/). You need version 1.6 or later. Install it with `brew install mosquitto` on macOS or `sudo apt install mosquitto-clients` on Debian and Ubuntu.

    The command shown in the App also has `-i <name> -c`, which asks for a persistent session. Both commands work, and the server continues after the last record you acknowledged in either case.

=== "Python"

    With [paho-mqtt](https://pypi.org/project/paho-mqtt/) 2.0 or later (`pip install paho-mqtt`):

    ```python
    import ssl

    import paho.mqtt.client as mqtt

    TOPIC = "scurid/v1/data/<organization>/#"

    tls = ssl.create_default_context(cafile="scurid-ca.pem")
    tls.load_cert_chain("my-system.crt", "my-system.key")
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

    With [paho.mqtt.golang](https://github.com/eclipse/paho.mqtt.golang) (`go get github.com/eclipse/paho.mqtt.golang`):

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
    	cert, err := tls.LoadX509KeyPair("my-system.crt", "my-system.key")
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

Acknowledge a message only after you have stored or processed it. A record you do not acknowledge is sent again.

## Try it out

1. Start `mosquitto_sub` with the command above and leave it running.
2. On a device whose agent belongs to your subscriber, [send a record](../send-device-data.md).
3. Check the output of `mosquitto_sub`. With `-v`, each message is printed as its topic followed by its payload:

    ```
    scurid/v1/data/<organization>/<agent DID>/<schema alias>/<schema version> {"envelopeVersion":1, ...}
    ```

    If the subscriber's message format is **Protobuf**, the payload is binary and does not print as text. Ask your administrator for a subscriber with the **JSON** format while you test.

4. Ask your administrator to open **Data > Device Data > MQTT delivery** in the Scurid App and choose your subscriber. It shows **Connected**, and the record appears under **Recent data** with the badge **Delivered**.

A new subscriber receives the records stored after it was created. Records sent before that are not delivered to it.

## Troubleshooting

| Symptom | Cause | What to do |
|---|---|---|
| The TLS handshake fails or the connection closes before MQTT connects. | No client certificate was sent, or it was not issued by this Scurid Server. | Pass the certificate and key the administrator gave you. Check that you connect to the server that issued them. |
| The client reports that the server certificate cannot be verified. | The client does not trust the Scurid CA, or the host name does not match the server certificate. | Use `scurid-ca.pem` as the CA file. Connect to the address shown as **Customer data address**. |
| The server refuses the MQTT connection as not authorized. | The subscriber is disabled or deleted, or the certificate is expired or revoked. | Ask your administrator to check the subscriber and its **Certificate** status in the App. |
| The subscription is refused. | The topic filter is outside `scurid/v1/data/<organization>/`, for example `#` or `scurid/v1/data/#`, or it is a shared subscription. | Subscribe to `scurid/v1/data/<organization>/#` or a filter below it. See [MQTT topics](../../reference/mqtt-topics.md). |
| Connected and subscribed, but no messages arrive. | No agent of the subscriber has sent data since the subscriber was created, or your filter does not match the agents' topics. | Subscribe to `scurid/v1/data/<organization>/#`. Ask your administrator to check [Monitor data flow](../monitor-data-flow.md). |
| The same record arrives more than once. | The client did not acknowledge it before it disconnected. | Acknowledge every message. Drop duplicates by agent, stream and `seq`. |
| The connection drops when another instance starts. | Both instances use the same subscriber. A new connection replaces the earlier one. | Run one connection per subscriber, or ask for a second subscriber. |
| Delivery of one stream stops at a large record (MQTT 5). | The record is larger than the maximum packet size your client announced. | Raise or remove the client's maximum packet size. |
| Publishing fails. | The connection is read-only. | Do not publish on this connection. |
| The payload is not readable text. | The subscriber's message format is **Protobuf**. | Decode it as described in [Message format](message-format.md), or use a subscriber with the **JSON** format. |

## See also

- [Message format](message-format.md)
- [Verify record signatures](verify-signatures.md)
- [Delivery and retention](delivery-and-retention.md)
- [MQTT topics](../../reference/mqtt-topics.md)
