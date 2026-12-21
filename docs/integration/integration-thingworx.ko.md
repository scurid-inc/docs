이 페이지에서는 Scurid가 IIoT 플랫폼인 PTC ThingWorx의 기본 제공 인증 및 권한 부여 메커니즘과 어떻게 연동하고, 이를 어떻게 보완하고 지원하는지 설명합니다.

Scurid의 분산 디지털 ID를 ThingWorx와 연동하는 방법은 간단합니다. 외부 플러그인을 가져오거나 ThingWorx용 확장을 만들 필요가 없습니다.

!!! tip "제거 후 교체 방식이 아닙니다"
    Scurid 연동은 ThingWorx의 표준 동작 방식을 제거하고 교체하지 않으며, ThingWorx의 기존 디지털 ID 메커니즘에 보안 계층을 추가합니다.

## 주요 특징 { #key-highlights }
* 새 디바이스를 온보딩하는 시간을 대폭 줄입니다. 
* 최소한의 수작업과 구성만으로 보안을 확보합니다.
* "중간자(man-in-the-middle)" 공격 벡터를 줄이거나 제거합니다.
* Edge 디바이스에 Application Key를 배포하기 위해 `bash` 스크립트 등의 맞춤형 메커니즘을 구축하는 경우, 고정 자격 증명을 사용할 필요가 없어집니다. 
* ThingWorx의 기본 인증 메커니즘인 [Application Key](https://support.ptc.com/help/thingworx/platform/r9/en/index.html#page/ThingWorx/Help/Composer/Security/ApplicationKeys/ApplicationKeys.html)를 엣지 디바이스에 전달하는 데 필요한 수작업을 없앱니다.
* Scurid는 ThingWorx 내에서 액세스 권한을 생성하거나 할당하지 않으므로, 새로운 사용자와 애플리케이션 키에 어떤 액세스 권한을 할당할지 사용자가 완전히 제어할 수 있습니다.
* 모든 통신은 TLS를 통해 이루어집니다.


## 범위 및 용도 { #scope-and-use }

이 연동은 다음과 같은 사용자를 위한 것입니다.

* ThingWorx IIoT Platform을 이미 보유하고 있거나 배포할 계획인 사용자.
* `ThingWorx Edge Java SDK`, `ThingWorx Edge C SDK` 등의 ThingWorx Edge SDK를 사용하여 IoT Edge 디바이스에 연결하고 데이터를 수집하는 사용자. 이 연동은 `Python`으로 작성한 REST 기반 커넥터와 같은 맞춤형 커넥터도 지원합니다. 
* ThingWorx Server에서 디바이스를 식별하고 인증하기 위해 ThingWorx 기반 `Application Keys`를 생성하여 IoT Edge 디바이스에 전달하는 사용자.

## 사전 요구 사항 { #pre-requisites }

* 실행 중인 ThingWorx Server가 있고 다음을 준비해야 합니다.
  * ThingWorx Server 및 포트 정보. 예: `https://localhost:443/Thingworx`
  * ThingWorx에서 다음 엔터티를 생성할 수 있는 충분한 권한을 가진, ThingWorx에 생성된 `Application Key`
    * [Things](https://support.ptc.com/help/thingworx/platform/r9/en/index.html#page/ThingWorx/Help/Composer/Things/Things.html)
    * [User](https://support.ptc.com/help/thingworx/platform/r9/en/index.html#page/ThingWorx/Help/Composer/Security/Users/Users.html)
    * [Application Key](https://support.ptc.com/help/thingworx/platform/r9/en/index.html#page/ThingWorx/Help/Composer/Security/ApplicationKeys/ApplicationKeys.html)
* Scurid 설치와 온보딩을 완료해야 합니다. [빠른 시작](../quickstart/quickstart-on-premise.md) 가이드를 참조하세요

## Scurid의 디지털 ID로 ThingWorx 활성화 { #enabling-thingworx-with-scurids-digital-identity }

### 1단계: Scurid에 ThingWorx 서버 정보 구성 { #step-1-configure-thingworx-server-information-in-scurid }
로컬에 설치된 Scurid App에 포트를 포함한 서버 주소와 Application Key를 입력합니다. Scurid는 이 정보를 사용하여 REST API 연결을 수립하고, Scurid에서 새 디바이스 ID가 승인될 때 User와 Application Key를 생성합니다.

### 2단계: Scurid Edge agent 설치 및 실행 { #step-2-install-and-run-scurid-edge-agent }
Scurid Edge agent는 다양한 엣지 플랫폼에서 동작하도록 설계된 작은 클라이언트입니다. Scurid Edge Agent를 실행하고 Scurid Server를 가리키도록 지정합니다.

```shell
$ ./scuridedgeagent-linux-arm7 -spaaddr <scuridServerAddress>:443
```

그런 다음 Scurid App에서 에이전트를 열고 **Integrations** 탭에서 ThingWorx를 켭니다.

!!! note
    이전 에이전트 버전에서는 `-twxreg` 플래그로 ThingWorx를 활성화했습니다. 이 플래그는 제거되었으며, 이제 ThingWorx는 App에서 에이전트별로 활성화합니다.

Scurid Edge Agent는 다음 작업을 자동으로 수행합니다

   1. 디바이스에 새 디지털 ID 지갑을 생성합니다 
   2. 새 분산 디지털 ID를 생성합니다
   3. 개인 키를 암호화하여 디바이스에 저장합니다 
   4. 다음과 같은 여러 종류의 하드웨어 정보로 구성된 필수 디바이스 컨텍스트를 수집합니다
      1. OS 및 RAM 정보
      2. MAC 주소 등 
      3. 이 디바이스 컨텍스트는 2단계에서 생성한 공개 키와 함께 묶여 Scurid App으로 전송되며, `Home > Agents > Pending`에서 확인할 수 있습니다 ![참조](../img/pendingagent_twx.png)
        a. Pending 상태의 ID를 클릭하면 Public ID를 볼 수 있습니다, ![참조](../img/pendingagent_publicid_twx.png)  
        b. `Device Context`로 전환하면 하드웨어 정보를 볼 수 있습니다 ![참조](../img/pendingagent_dc_twx.png)
      4. Scurid Edge Agent는 Scurid App에서 사용자의 승인을 기다립니다
   5. 에이전트의 ID를 승인하려면 `Home > Agents > Pending > Click on the Pending Agent > Click Approve`로 이동합니다 ![참조](../img/approvedagent_twx.png). 

      에이전트/디바이스의 ID를 승인하면 다음 이벤트가 자동으로 트리거됩니다.

      * Scurid에 ID를 등록하면 Scurid SSI Service 아래 Scurid가 호스팅하는 분산 원장에 트랜잭션이 발생합니다.
      * Scurid Edge Agent의 요청, 디바이스 컨텍스트 및 타임스탬프에 서명하여 승인 서명을 생성합니다
      * 다음으로 Scurid 서버가 ThingWorx에 다음을 요청합니다.
        * Scurid Edge Agent의 공개 키/Public ID를 사용하여 새 User 생성 ![참조](../img/twx-usercreation.png)
        * 이전 단계의 사용자를 참조하는 새 Application Key 생성 ![참조](../img/applicationkey_twx.png)
   6. `Parent identity`의 승인 키. Parent identity는 Scurid 스택을 설치할 때 사용자에게 속하도록 자동으로 생성됩니다 
   7. 에이전트 자체의 ID와 승인 날짜 등 기타 컨텍스트 정보 

### 3단계: Edge에서 ThingWorx Application Key 사용 { #step-3-access-thingworx-application-key-on-the-edge }

마지막으로 Scurid Server는 `Approval Signature`와 ThingWorx의 `Application Key`를 패키징하여 IoT Edge 디바이스에서 실행 중인 Scurid Edge Agent로 보냅니다. 이로써 디바이스의 디지털 ID 온보딩과 ThingWorx `Application Key`의 디바이스 전달이 완료되며, 이 디바이스에서 실행되는 ThingWorx Edge SDK 소프트웨어가 키를 바로 사용할 수 있습니다.
    
