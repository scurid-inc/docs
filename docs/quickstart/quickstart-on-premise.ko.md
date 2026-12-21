# 빠른 시작 - 온프레미스 { #quickstart-on-premise }

## 개요 { #overview }
이 페이지에서는 온프레미스 배포로 Scurid Platform을 시작하는 방법을 설명합니다.

!!! info
   
      Scurid 플랫폼은 세 가지 주요 구성 요소로 이루어집니다.

      1. Scurid [Edge Agent](https://www.scurid.com/products/edge-agent) 및 [MicroScurid-C SDK](https://www.scurid.com/products/micro-scurid-c)
      2. Scurid [Server](https://www.scurid.com/products/server)
      3. 데스크톱 [App](https://www.scurid.com/products/app)   


??? tip "관리형 배포에 관심이 있으신가요?"

    관리형 배포에 관심이 있다면 여기에서 요청을 등록하세요 [지원](https://scurid.atlassian.net/servicedesk/customer/portal/){ .md-button }


### 다운로드 { #downloads }

[Getting Started](https://www.scurid.com/get-started)로 이동하여 Scurid 소프트웨어 구성 요소의 최신 버전을 다운로드합니다.

??? info "서비스 계약"

    Scurid 소프트웨어를 다운로드하면 [서비스 계약](https://www.scurid.com/service-agreement)에 동의하는 것으로 간주됩니다.

#### Scurid Edge Agent 다운로드 { #download-scurid-edge-agent }

다양한 하드웨어 및 OS 플랫폼용 빌드가 제공됩니다. 사용 중인 플랫폼에 맞는 빌드를 다운로드하세요. 지원되는 최신 플랫폼은 다운로드 페이지에서 확인하세요.

#### Scurid App 다운로드 { #download-scurid-app }

`linux`, `macos`, `windows` 플랫폼용 빌드가 제공됩니다. 사용 중인 플랫폼에 맞는 빌드를 다운로드하세요.

#### Scurid Server 다운로드 { #download-scurid-server }
다운로드 페이지에서 사용 중인 플랫폼에 맞는 빌드를 다운로드합니다. `linux`, `macos`, `windows` 플랫폼용 빌드가 제공됩니다.

1. config 폴더를 만들고 그 안에 다음 내용으로 config.yaml 파일을 만듭니다.
    ```yaml
    ServerCert:
     CommonName: example.com # domain name of the server
     Country: DK # country
     Province: Copenhagen # city
     Locality: Copenhagen # city
     Organization: Example ApS # name of the organization
     OrganizationalUnit: Software Team # name of the team
     EmailAddress: info@example.com # email address
     LifetimeDays: 90 # number of days the certificate is valid
     SubjectAlternativeNames:
        - "*.yourcompany.com" # Wildcard domain
     CertStorageDirectory: certs
    Monitoring:
     Port: 8081 # default, used by prometheus
     Address: localhost # default, used by prometheus
    ```
2. 터미널을 열고 다운로드한 Server 바이너리를 실행합니다. 터미널을 닫지 않도록 주의하세요.
    ```shell
    ./<binary name> -serverconfig config/config.yaml
    ```
=== "linux"
    ```shell
    ./<binary name-linux> -serverconfig config/config.yaml
    ``` 
=== "macos"
    ```shell
    ./<binary name-darwin> -serverconfig config/config.yaml
    ```

=== "windows"
    ```shell
    .\<binary name-windows> -serverconfig config/config.yaml
    ```

## 2단계: Scurid Server 및 App 실행 { #step-2-launching-scurid-server-and-app }
이 단계에서는 사용자 온보딩 과정을 완료하는 데 필요한 서버 및 일부 구성을 설정합니다.

1. Scurid App을 실행합니다 ![실행](../img/v23-0-2/scurid-launch.png)  
2. Create a new instance를 선택하고 유효한 이메일 주소를 입력한 다음 서비스 약관에 동의하여 가입합니다 ![새 인스턴스 생성](../img/v23-0-2/create-new-instance.png)
3. 위 단계를 마치면 이메일 확인을 위한 코드가 이메일로 전송됩니다.
4. 다음 화면에서 필요에 가장 적합한 요금제를 선택합니다. Scurid는 비프로덕션 용도의 무료 요금제를 제공합니다.
5. On-Premise를 선택하고 서버 주소, 포트, 그리고 Scurid Server가 데이터를 보관할 스토리지 디렉터리를 입력합니다 ![서버 구성](../img/v23-0-2/on-premise-server-details.png)
6. 사용자 유형을 선택하고 다음을 클릭합니다 ![사용자 유형](../img/v23-0-2/select-user-type.png)
7. 국가를 선택합니다 ![국가](../img/v23-0-2/select-country.png)
8. 이름을 입력하고 다음을 클릭합니다 ![이름](../img/v23-0-2/first-last-name.png)
9. 이메일로 받은 코드를 입력하고 다음을 클릭합니다 ![코드](../img/v23-0-2/verify-code.png)
10. 13자 길이의 마스터 패스프레이즈를 만들고 다음을 클릭합니다 ![패스프레이즈](../img/v23-0-2/master-passphrase.png)
11. CockroachDB의 Managed Serverless(PoC 및 초기 프로젝트에 적합)를 기본으로 지원하며, 자체 CockroachDB 인스턴스를 연결할 수도 있습니다. 이 단계를 건너뛰고 나중에 구성해도 됩니다. ![cockroachdb](../img/v23-0-2/db-setup.png)


이것으로 끝입니다. 이제 에이전트를 배포하고 에이전트로 새 ID를 생성할 준비가 되었습니다.


## 3단계: IoT 하드웨어에 Scurid Edge Agent 배포 { #step-3-deploying-scurid-edge-agent-on-your-iot-hardware }

에이전트는 단일 바이너리이며, 원하는 플랫폼에서 서비스로 실행되도록 쉽게 구성할 수 있습니다. 추가 요소가 필요 없는 완전히 독립적인 바이너리입니다.

`linux` 또는 관련 플랫폼에서 에이전트를 처음 다운로드하는 경우 다음 명령으로 바이너리에 실행 권한을 부여해야 할 수 있습니다. 

예: 
```shell
sudo chmod +x scuridedgeagent-linux-arm7 
```

바이너리를 실행합니다. 에이전트가 서비스로 실행되도록 구성되지 않은 경우 터미널을 닫지 않도록 주의하세요.

예:
```shell
./scuridedgeagent-linux-xxx -spaaddr 192.168.1.232:443 -syncrate 30s
```