# Microsoft Azure IoT { #microsoft-azure-iot }

Azure Device Provisioning Service가 신뢰하는 디바이스 인증서를 Scurid가 발급하도록 합니다.

## 작동 방식 { #how-it-works }

Azure Device Provisioning Service(DPS)는 DPS에 등록한 CA 인증서로 서명된 X.509 인증서를 제시하는 디바이스를 등록할 수 있습니다. 이 연동을 사용하면 Scurid Server가 해당 CA로 디바이스마다 인증서에 서명하고 Edge Agent가 이를 디바이스에 저장합니다.

1. 관리자가 CA 인증서와 그 개인 키를 Scurid Server에 업로드합니다. Azure DPS에 등록된 것과 동일한 CA 인증서여야 합니다.
2. 에이전트마다 인증서 주체(일반 이름, 조직 등)를 입력하고 Azure를 활성화합니다.
3. Edge Agent가 디바이스에서 4096비트 RSA 키 쌍과 해당 주체를 담은 인증서 서명 요청(CSR)을 생성합니다. 개인 키는 디바이스를 벗어나지 않습니다.
4. 에이전트가 CSR을 Scurid Server로 보냅니다. 서버는 업로드된 CA로 서명하고 디바이스 인증서를 반환합니다.
5. 에이전트가 개인 키, CSR 및 인증서를 디바이스에 저장합니다.

디바이스 인증서는 서명된 시점부터 1년간 유효합니다. 디바이스의 인증서가 더 이상 유효하지 않으면 에이전트는 새 키 쌍과 CSR을 생성하고 새 인증서를 요청합니다.

## 시작하기 전에 { #before-you-begin }

- Azure IoT Hub Device Provisioning Service 인스턴스.
- DPS에 등록되고 검증된 CA 인증서와 그 개인 키. 두 파일 모두 PEM으로 인코딩되어 있어야 합니다.
- Scurid 관리자 계정. 관리자만 연동 설정을 저장할 수 있습니다.
- [승인된 에이전트](../devices/approve-devices.md).

개인 키는 다음 PEM 형식 중 어느 것이든 사용할 수 있습니다.

| PEM 헤더 | 키 유형 |
|---|---|
| `-----BEGIN RSA PRIVATE KEY-----` | RSA (PKCS #1) |
| `-----BEGIN PRIVATE KEY-----` | RSA 또는 ECDSA (PKCS #8) |
| `-----BEGIN EC PRIVATE KEY-----` | ECDSA (SEC 1) |

!!! warning
    업로드하는 개인 키로 Azure DPS가 수락하는 인증서에 서명할 수 있습니다. 조직의 루트 CA가 아니라 디바이스 인증서 전용 CA를 사용하세요.

## CA 인증서 및 키 업로드 { #upload-the-ca-certificate-and-key }

1. Scurid App에서 **Settings > Integrations**로 이동합니다.
2. **Microsoft Azure** 카드에서 **Configure**를 클릭합니다.
3. **Azure certificate** 아래에서 **Upload CA Certificate**를 클릭하고 CA 인증서 파일을 선택합니다.
4. **Private Key** 아래에서 **Upload Private Key**를 클릭하고 개인 키 파일을 선택합니다.

파일 선택기는 `.pem`, `.cer`, `.crt` 및 `.key` 파일을 허용합니다. 각 파일은 선택하는 즉시 저장됩니다. 별도의 저장 단계는 없습니다.

파일을 교체하려면 파일 옆의 편집 아이콘을 클릭합니다. 제거하려면 삭제 아이콘을 클릭합니다.

## 에이전트에 Azure 활성화 { #enable-azure-for-an-agent }

!!! note "초안"
    이 섹션은 작성 중입니다.

## 확인 { #verify }

디바이스에서 에이전트의 저장소 디렉터리(`-store`, 기본값 `./store`)에 있는 `azuredevicecerts` 폴더를 엽니다. 폴더에는 다음이 들어 있습니다.

| 파일 | 내용 |
|---|---|
| `privatekey.pem` | 디바이스의 개인 키 |
| `csr.pem` | 인증서 서명 요청 |
| `cert.pem` | CA가 서명한 디바이스 인증서 |

인증서가 해당 CA에서 발급되었는지 확인합니다.

```shell
openssl x509 -in store/azuredevicecerts/cert.pem -noout -subject -issuer -dates
```

발급자는 업로드한 CA 인증서의 주체입니다. 이제 Azure IoT 디바이스 클라이언트가 `cert.pem`과 `privatekey.pem`을 사용하여 DPS를 통해 디바이스를 프로비저닝할 수 있습니다.
