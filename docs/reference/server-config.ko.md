# 서버 구성 파일 { #server-configuration-file }

서버의 `config.yaml`에 대한 레퍼런스입니다.

Scurid Server는 시작할 때 이 파일을 한 번 읽습니다. 파일에는 두 개의 섹션이 있습니다. `ServerCert`는 서버가 자체적으로 요청하는 TLS 인증서를 기술하고, `Monitoring`은 메트릭이 제공되는 위치를 설정합니다.

서버는 작업 디렉터리를 기준으로 `config/config.yaml`에서 파일을 찾습니다. 다른 경로를 사용하려면 `-serverconfig` 플래그로 서버를 시작하세요.

```shell
./<binary name> -serverconfig /etc/scurid/config.yaml
```

파일이 없거나 필수 필드가 비어 있으면 서버가 시작되지 않습니다. 파일을 변경한 후에는 서버를 재시작하세요.

그 밖의 모든 서버 설정은 [명령줄 플래그](../server/flags.md)이거나 Scurid App에서 설정합니다.

## ServerCert { #servercert }

서버는 시작할 때 개인 키를 생성하고 이 섹션의 값을 사용하여 Scurid SSI 서비스에 TLS 인증서를 요청합니다. 동일한 인증서가 서버의 모든 TLS 리스너를 보호합니다. 포트 443의 gRPC와 MQTT, 8883의 MQTT, 8888의 TCP 엔드포인트, 그리고 선택 사항인 RTSPS 리스너가 해당합니다. [포트](ports.md)를 참조하세요.

| 필드 | 필수 | 설명 |
|---|---|---|
| `CommonName` | 예 | 인증서의 일반 이름(Common Name). 서버의 DNS 이름을 사용하세요. 예: `scurid.example.com`. |
| `Country` | 예 | 두 글자 국가 코드. 예: `DK`. |
| `Province` | 예 | 주 또는 도. |
| `Locality` | 예 | 도시. |
| `Organization` | 예 | 조직의 이름. |
| `OrganizationalUnit` | 예 | 팀 또는 부서. |
| `EmailAddress` | 예 | 연락처 이메일 주소. |
| `LifetimeDays` | 예 | 인증서가 유효한 일수. 30일에서 10년 사이의 값을 사용하세요. |
| `SubjectAlternativeNames` | 예 | 인증서가 유효한 DNS 이름의 목록. 에이전트, App 및 기타 클라이언트가 서버에 접근할 때 사용하는 모든 호스트 이름을 포함하세요. `*.example.com`과 같은 와일드카드가 허용됩니다. 여기에 IP 주소를 넣지 마세요. |
| `IPAddresses` | 아니요 | 인증서가 유효한 IPv4 또는 IPv6 주소의 목록. 클라이언트가 IP 주소로 서버에 연결하는 경우 설정하세요. |
| `CertStorageDirectory` | 예 | 서버가 인증서(`server-ca-cert.pem`)와 개인 키(`server-key.pem`)를 저장하는 디렉터리. 존재하지 않으면 생성됩니다. |

클라이언트는 자신이 연결하는 호스트 이름 또는 IP 주소를 기준으로 서버 인증서를 검증합니다. `-spaaddr scurid.example.com:443`으로 시작한 에이전트는 `scurid.example.com`이 `SubjectAlternativeNames`에 있는 경우에만 연결됩니다. `-spaaddr 10.10.0.3:443`으로 시작한 에이전트는 `10.10.0.3`이 `IPAddresses`에 있는 경우에만 연결됩니다.

**갱신**

- 서버는 인증서를 `CertStorageDirectory`에 보관하며, 인증서가 유효한 동안에는 재시작 후에도 다시 사용합니다.
- 서버는 6시간마다 인증서를 확인하고, 남은 유효 기간이 7일 미만이면 새 인증서를 요청합니다. 리스너는 재시작 없이 새 인증서를 적용합니다.
- `IPAddresses`를 추가하거나 변경하면 서버는 다음 시작 시 새 인증서를 요청합니다.
- 다른 필드의 변경 사항은 인증서가 다음에 갱신될 때 적용됩니다. 지금 적용하려면 서버를 중지하고 `CertStorageDirectory`에서 `server-ca-cert.pem`과 `server-key.pem`을 삭제한 다음 서버를 다시 시작하세요.

현재 인증서가 어떤 이름과 주소를 포함하는지 확인하려면:

```shell
openssl x509 -in certs/server-ca-cert.pem -noout -ext subjectAltName
```

## Monitoring { #monitoring }

`-monitor` 플래그가 `true`(기본값)이면 서버는 이 주소의 `/metrics`에서 HTTP로 Prometheus 메트릭을 제공합니다. [서버 메트릭](../monitoring.md)을 참조하세요.

| 필드 | 필수 | 설명 |
|---|---|---|
| `Port` | 예 | 메트릭 엔드포인트의 포트. 예제에서는 `8081`을 사용합니다. |
| `Address` | 예 | 메트릭 엔드포인트가 수신 대기하는 주소. `localhost`이면 서버 호스트에서만 메트릭에 접근할 수 있습니다. |

메트릭 엔드포인트에는 인증과 TLS가 없습니다. Prometheus가 다른 호스트에서 실행되는 경우 `Address`를 사설 네트워크의 주소로 설정하고 방화벽으로 액세스를 제한하세요.

## 예제 { #example }

```yaml
ServerCert:
  CommonName: scurid.example.com
  Country: DK
  Province: Copenhagen
  Locality: Copenhagen
  Organization: Example ApS
  OrganizationalUnit: Operations
  EmailAddress: admin@example.com
  LifetimeDays: 90
  SubjectAlternativeNames:
    - "scurid.example.com"
  # Optional: IP addresses that clients use to reach the server.
  # IPAddresses:
  #   - "10.10.0.3"
  CertStorageDirectory: certs
Monitoring:
  Port: 8081
  Address: localhost
```
