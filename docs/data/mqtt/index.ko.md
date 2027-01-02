# MQTT로 디바이스 데이터 수신 { #receive-device-data-over-mqtt }

Scurid는 디바이스 데이터를 MQTT를 통해 자체 시스템으로 직접 전달할 수 있습니다. 데이터를 수신하는 각 시스템이 **구독자**입니다. 구독자는 클라이언트 인증서로 Scurid Server에 연결하여 자신에게 지정된 에이전트의 레코드를 순서대로 수신합니다. 해당 에이전트의 서명을 끄지 않는 한 각 레코드는 디바이스의 에이전트가 서명합니다.

## 작동 방식 { #how-it-works }

1. 디바이스의 애플리케이션이 같은 디바이스에 있는 Scurid Edge Agent로 데이터를 전송합니다.
2. 에이전트가 각 레코드에 서명하고 디스크에 저장한 다음 Scurid Server로 업로드합니다.
3. 서버는 해당 에이전트의 모든 구독자가 확인 응답할 때까지 또는 보존 기간이 끝날 때까지 중 먼저 도래하는 시점까지 레코드를 보관합니다.
4. MQTT 클라이언트가 `scurid/v1/data/<organization>/` 아래의 토픽에서 레코드를 수신합니다.

전달은 에이전트 및 데이터 구조별로 최소 한 번, 순서대로 이루어집니다. 보존 기간보다 오래 연결하지 않은 구독자는 그동안 만료된 레코드를 받지 못합니다. [전달 및 보존](delivery-and-retention.md)을 참조하세요.

## 필요한 항목 { #what-you-need }

- MQTT 전달을 지원하는 Scurid Server와 Edge Agent.
- 데이터 대상이 **MQTT**인 에이전트. 에이전트에는 하나의 대상만 있습니다. 데이터는 데이터베이스 또는 MQTT 구독자 중 한 곳으로만 전달됩니다.
- 클라이언트 인증서를 사용하는 TLS를 지원하는 MQTT 3.1.1 또는 MQTT 5 클라이언트.

## 설정하기 { #set-it-up }

<div class="grid cards" markdown>

-   **MQTT를 대상으로 선택**

    ---

    에이전트의 데이터 대상을 MQTT로 설정합니다.

    [MQTT를 대상으로 선택](../storage-destinations.md)

-   **구독자 추가**

    ---

    구독자를 생성하고 인증서를 발급합니다.

    [구독자 추가](add-subscriber.md)

-   **클라이언트 연결**

    ---

    구독하고 첫 레코드를 수신합니다.

    [클라이언트 연결](connect-client.md)

-   **메시지 형식**

    ---

    데이터 레코드의 필드.

    [메시지 형식](message-format.md)

-   **서명 검증**

    ---

    레코드가 디바이스에서 온 것인지 확인합니다.

    [서명 검증](verify-signatures.md)

-   **전달 및 보존**

    ---

    순서, 중복, 데이터 대기 기간.

    [전달 및 보존](delivery-and-retention.md)

</div>
