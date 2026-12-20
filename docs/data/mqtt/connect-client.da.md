# Forbind en MQTT-klient { #connect-an-mqtt-client }

!!! warning "Beta"
    Tilgængelig i betabuilds af v26.1.3. Detaljer kan ændre sig inden den generelle udgivelse.

Forbind dit system til Scurid Server, og modtag enhedsdata.

## Før du begynder { #before-you-begin }

Få følgende fra din Scurid-administrator (se [Tilføj en abonnent](add-subscriber.md)):

- Kundedataadressen, for eksempel `scurid.example.com:443`
- Scurid CA-certifikatet, `scurid-ca.pem`
- Dit klientcertifikat og dets private nøgle
- Dit topic, for eksempel `scurid/v1/data/<organization>/#`. For agenter uden organisation er organisationssegmentet `_`.

## Forbindelsesindstillinger { #connection-settings }

| Indstilling | Værdi |
|---|---|
| Transport | TLS 1.2 eller 1.3 |
| Port | Serverens hovedport, normalt 443 |
| ALPN | `mqtt` |
| Protokol | MQTT 3.1.1 eller MQTT 5 |
| Autentificering | Klientcertifikat (gensidig TLS). Intet brugernavn eller adgangskode |
| Servercertifikat | Verificér det mod `scurid-ca.pem` |
| Klient-id | Vilkårligt. Serveren identificerer dig ud fra dit certifikat |
| Session | Clean session (MQTT 3.1.1) eller clean start (MQTT 5) |
| Maksimal QoS | 1 |

Forbindelsen er skrivebeskyttet. Publicering afvises.

Der tillades én forbindelse pr. abonnent. En ny forbindelse med samme abonnents certifikat erstatter den tidligere.

Du behøver ikke en vedvarende MQTT-session. Serveren gemmer din position for hver strøm og fortsætter efter den sidste post, du har kvitteret for. Se [Levering og opbevaring](delivery-and-retention.md).

## Abonnér { #subscribe }

Abonnér på dit topic med QoS 1. Erstat `<organization>` med navnet på din organisation og filnavnene med dine egne.

=== "mosquitto_sub"

    ```shell
    mosquitto_sub -h scurid.example.com -p 443 --tls-alpn mqtt \
      --cafile scurid-ca.pem --cert subscriber.crt --key subscriber.key \
      -q 1 -v -t "scurid/v1/data/<organization>/#"
    ```

=== "Python"

    Med [paho-mqtt](https://pypi.org/project/paho-mqtt/) 2.0 eller nyere (`pip install paho-mqtt`):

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

    Med [paho.mqtt.golang](https://github.com/eclipse/paho.mqtt.golang) (`go get github.com/eclipse/paho.mqtt.golang`):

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

Kvittér først for en meddelelse, når du har gemt eller behandlet den. En post, du ikke kvitterer for, sendes igen.

## Prøv det af { #try-it-out }

1. Start `mosquitto_sub` med kommandoen ovenfor, og lad den køre.
2. [Send en post](../send-device-data.md) på en enhed, hvis agent hører til din abonnent.
3. Kontrollér outputtet fra `mosquitto_sub`. Med `-v` udskrives hver meddelelse som sit topic efterfulgt af sin payload:

    ```
    scurid/v1/data/<organization>/<agent DID>/<schema alias>/<schema version> {"envelopeVersion":1, ...}
    ```

    Hvis abonnentens meddelelsesformat er **Protobuf**, er payloaden binær og udskrives ikke som tekst. Bed din administrator om en abonnent med formatet **JSON**, mens du tester.

4. Bed din administrator om at åbne **Data > Device Data > MQTT delivery** i Scurid App og vælge din abonnent. Den viser **Connected**, og posten vises under **Recent data** med mærkatet **Delivered**.

En ny abonnent modtager de poster, der gemmes, efter at den er oprettet. Poster, der er sendt før det, leveres ikke til den.

## Fejlfinding { #troubleshooting }

| Symptom | Årsag | Hvad du skal gøre |
|---|---|---|
| TLS-handshaket mislykkes, eller forbindelsen lukkes, før MQTT forbinder. | Der blev ikke sendt et klientcertifikat, eller det er ikke udstedt af denne Scurid Server. | Angiv det certifikat og den nøgle, administratoren gav dig. Kontrollér, at du forbinder til den server, der udstedte dem. |
| Klienten melder, at servercertifikatet ikke kan verificeres. | Klienten har ikke tillid til Scurid CA, eller værtsnavnet svarer ikke til servercertifikatet. | Brug `scurid-ca.pem` som CA-fil. Forbind til den adresse, der vises som **Customer data address**. |
| Serveren afviser MQTT-forbindelsen som ikke autoriseret. | Abonnenten er deaktiveret eller slettet, eller certifikatet er udløbet eller tilbagekaldt. | Bed din administrator om at kontrollere abonnenten og dens **Certificate**-status i appen. |
| Abonnementet afvises. | Topic-filteret ligger uden for `scurid/v1/data/<organization>/`, for eksempel `#` eller `scurid/v1/data/#`, eller det er et delt abonnement. | Abonnér på `scurid/v1/data/<organization>/#` eller et filter under det. Se [MQTT-topics](../../reference/mqtt-topics.md). |
| Forbundet og abonneret, men der kommer ingen meddelelser. | Ingen af abonnentens agenter har sendt data, siden abonnenten blev oprettet, eller dit filter matcher ikke agenternes topics. | Abonnér på `scurid/v1/data/<organization>/#`. Bed din administrator om at tjekke [Overvåg dataflow](../monitor-data-flow.md). |
| Den samme post ankommer mere end én gang. | Klienten kvitterede ikke for den, før forbindelsen blev afbrudt. | Kvittér for hver meddelelse. Kassér dubletter ud fra agent, strøm og `seq`. |
| Forbindelsen afbrydes, når en anden instans starter. | Begge instanser bruger samme abonnent. En ny forbindelse erstatter den tidligere. | Kør én forbindelse pr. abonnent, eller bed om en abonnent mere. |
| Leveringen af en strøm stopper ved en stor post (MQTT 5). | Posten er større end den maksimale pakkestørrelse, din klient har annonceret. | Hæv eller fjern klientens maksimale pakkestørrelse. |
| Publicering mislykkes. | Forbindelsen er skrivebeskyttet. | Publicér ikke på denne forbindelse. |
| Payloaden er ikke læsbar tekst. | Abonnentens meddelelsesformat er **Protobuf**. | Afkod den som beskrevet i [Meddelelsesformat](message-format.md), eller brug en abonnent med formatet **JSON**. |

## Se også { #see-also }

- [Meddelelsesformat](message-format.md)
- [Verificér postsignaturer](verify-signatures.md)
- [Levering og opbevaring](delivery-and-retention.md)
- [MQTT-topics](../../reference/mqtt-topics.md)
