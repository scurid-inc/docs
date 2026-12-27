# 구독자 추가 { #add-a-subscriber }

!!! warning "베타"
    v26.1.3 베타 빌드에서 사용할 수 있습니다. 정식 출시 전에 세부 사항이 변경될 수 있습니다.

디바이스 데이터를 수신해야 하는 시스템마다 구독자를 생성하고 클라이언트 인증서를 발급합니다. 이 과정을 마치면 해당 시스템이 연결하는 데 필요한 파일과 설정을 갖추게 됩니다.

## 시작하기 전에 { #before-you-begin }

- Scurid App에 관리자로 로그인되어 있어야 합니다. 다른 사용자에게는 이 설정이 보이지 않습니다.
- 승인된 에이전트 중 하나 이상이 데이터 대상으로 **MQTT**를 사용해야 합니다. [디바이스 데이터 대상 선택](../storage-destinations.md)을 참조하세요.
- **Settings > General**에 **Customer data address** 행이 표시되어야 합니다. 표시되지 않으면 서버가 MQTT 전달을 제공하지 않는 것입니다.

구독자는 한 조직의 에이전트에서 데이터를 수신합니다. 여러 조직의 에이전트를 같은 시스템으로 전달하려면 조직마다 구독자를 하나씩 생성하세요.

## 구독자 생성 { #create-the-subscriber }

1. **Settings > General**을 엽니다.
2. **Subscribers** 행에서 **Manage**를 클릭합니다. ![Subscribers row in General settings](../../img/v26-1-3/settings-data-subscribers-dark.png#only-dark) ![Subscribers row in General settings](../../img/v26-1-3/settings-data-subscribers-light.png#only-light)
3. **Add subscriber**를 클릭합니다. ![Subscribers list](../../img/v26-1-3/subscribers-list-dark.png#only-dark) ![Subscribers list](../../img/v26-1-3/subscribers-list-light.png#only-light)
4. 최대 100자의 **Name**을 입력합니다. 예를 들어 수신 시스템의 이름을 사용합니다.
5. **Organisation**을 선택합니다. 목록에는 MQTT 에이전트가 있는 조직이 표시됩니다. 어느 조직에도 속하지 않는 에이전트의 경우 **No organisation**을 선택합니다.
6. **Agents**에서 구독자가 데이터를 수신할 모든 에이전트를 선택합니다.
7. **Message format**을 선택합니다.
8. **Continue**를 클릭합니다.

App이 구독자를 생성하고 **Client certificate** 단계를 엽니다.

!!! note
    구독자가 생성된 후에는 App에서 구독자의 에이전트나 메시지 형식을 변경할 수 없습니다. 변경하려면 구독자를 삭제하고 다시 추가하세요. 나중에 MQTT로 설정한 에이전트는 기존 구독자에 추가되지 않습니다.

## 메시지 형식 선택 { #choose-the-message-format }

형식은 구독자가 수신하는 모든 메시지에 적용됩니다.

| 형식 | 메시지 페이로드 | 선택 시기 |
|---|---|---|
| **Protobuf** | 바이너리 Protobuf 인코딩의 레코드. 기본값입니다. | 시스템이 Protobuf를 디코딩하는 경우. 메시지 크기가 더 작습니다. |
| **JSON** | JSON 객체 형태의 레코드. 바이너리 필드는 Base64입니다. | 생성된 코드 없이 메시지를 읽으려는 경우. |

두 형식 모두 동일한 서명된 레코드를 담고 있습니다. [메시지 형식](message-format.md)을 참조하세요.

## 클라이언트 인증서 발급 { #issue-a-client-certificate }

구독자는 이 Scurid Server가 서명한 클라이언트 인증서로 인증합니다. 인증서를 받는 방법은 두 가지입니다.

| 옵션 | 개인 키가 생성되는 위치 | 사용 시기 |
|---|---|---|
| **Upload a CSR** (권장) | 수신 시스템. 개인 키가 시스템 밖으로 나가지 않습니다. | 시스템 소유자가 인증서 서명 요청을 생성할 수 있는 경우. |
| **Generate key and certificate** | Scurid Server. 한 번만 다운로드할 수 있습니다. | 테스트 등을 위해 동작하는 인증서가 당장 필요한 경우. |

두 경우 모두 **Valid for**에서 인증서의 유효 기간을 선택합니다. **30 days**, **90 days**, **1 year**, **2 years** 또는 **3 years** 중에서 선택할 수 있으며 기본값은 1년입니다.

## CSR 업로드 { #upload-a-csr }

1. 수신 시스템에서 개인 키와 인증서 서명 요청(CSR)을 생성합니다.

    ```shell
    openssl req -new -newkey ec -pkeyopt ec_paramgen_curve:P-256 \
      -pkeyopt ec_param_enc:named_curve -nodes \
      -keyout my-system.key -out my-system.csr -subj "/CN=my-system"
    ```

    서버가 CSR의 주체(subject)를 교체하므로 여기에 어떤 이름을 넣어도 상관없습니다. 허용되는 키는 ECDSA P-256, P-384, P-521, 2048비트 이상의 RSA, Ed25519입니다.

2. App에서 **Upload a CSR**을 선택합니다.
3. **Choose file**을 클릭하고 `my-system.csr`을 선택하거나 그 내용을 붙여 넣습니다.
4. **Valid for**를 선택합니다.
5. **Issue certificate**를 클릭합니다.
6. **Save certificate**와 **Save Scurid CA**를 클릭합니다.
7. **Done**을 클릭합니다.

인증서와 `scurid-ca.pem`을 수신 시스템의 소유자에게 보냅니다. 개인 키 `my-system.key`는 수신 시스템에 그대로 남습니다.

## 키와 인증서 생성 { #generate-a-key-and-certificate }

1. **Generate key and certificate**를 선택합니다.
2. **Valid for**를 선택합니다.
3. **Issue certificate**를 클릭합니다.
4. **Save certificate**, **Save private key**, **Save Scurid CA**를 클릭합니다.
5. **Done**을 클릭합니다.

!!! warning
    개인 키는 한 번만 표시됩니다. Scurid는 사본을 보관하지 않습니다. 분실한 경우 새 인증서를 발급하세요.

세 개의 파일을 보안 채널을 통해 수신 시스템의 소유자에게 전달합니다.

### 수신 시스템에 필요한 항목 { #what-the-receiving-system-needs }

**Certificate issued** 화면의 **Connect** 아래에 필요한 모든 항목이 나열됩니다.

| 항목 | 확인 위치 |
|---|---|
| 주소 | 화면의 **Address**, 그리고 **Settings > General**의 **Customer data address**. |
| 토픽 | 화면의 **Topic**. 예: `scurid/v1/data/<organization>/#`. |
| Scurid CA 인증서 | `scurid-ca.pem`. **Settings > General**의 **Scurid CA certificate** 행에서도 다운로드할 수 있습니다. |
| 클라이언트 인증서 | 저장한 `.crt` 파일. |
| 개인 키 | CSR 단계의 `my-system.key`, 또는 저장한 `.key` 파일. |

[MQTT 클라이언트 연결](connect-client.md)로 계속 진행하세요.

## 인증서 갱신 또는 폐기 { #renew-or-revoke-a-certificate }

**Settings > General > Subscribers**에서 구독자를 엽니다. **Certificate** 카드에는 현재 인증서의 상태가 표시됩니다. 예를 들어 날짜와 함께 **Valid until**, 남은 일수와 함께 **Expires in**, **Expired** 또는 **No certificate**가 표시됩니다.

갱신하려면:

1. **Renew**를 클릭합니다.
2. 첫 인증서를 발급할 때와 마찬가지로 새 CSR을 업로드하거나 새 키를 생성합니다.
3. **Issue certificate**를 클릭합니다.

이전 인증서는 만료될 때까지 계속 동작하므로 수신 시스템은 다운타임 없이 새 인증서로 전환할 수 있습니다.

개인 키를 분실한 경우 등 인증서를 폐기하려면, 인증서를 갱신하면서 **Issue certificate**를 클릭하기 전에 **Revoke the current certificates now**를 선택합니다. 폐기된 인증서를 사용하는 연결은 즉시 종료됩니다.

## 구독자 비활성화 또는 삭제 { #disable-or-delete-a-subscriber }

**Settings > General > Subscribers**에서 구독자를 엽니다.

| 작업 | 결과 |
|---|---|
| **Disable** | 구독자의 연결이 즉시 끊기며 다시 연결할 수 없습니다. 인증서는 유효한 상태로 유지됩니다. 레코드는 [보존 기간](delivery-and-retention.md)까지 구독자를 계속 기다립니다. 다시 연결할 수 있게 하려면 **Enable**을 클릭합니다. |
| **Delete** | 구독자와 해당 전달 위치가 제거되고 인증서가 더 이상 동작하지 않습니다. 이 작업은 되돌릴 수 없습니다. |

## 참고 항목 { #see-also }

- [MQTT 클라이언트 연결](connect-client.md)
- [전달 및 보존](delivery-and-retention.md)
- [데이터 흐름 모니터링](../monitor-data-flow.md)
