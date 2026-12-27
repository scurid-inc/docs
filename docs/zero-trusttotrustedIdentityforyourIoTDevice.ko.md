---
hide:
  - navigation
  - toc
---

<div class="sg" markdown>

# ID 생성 및 등록 { #create-and-register-an-identity }

디바이스가 생성하고 등록한 ID를, 함께 전송된 디바이스 컨텍스트를 검토한 후 승인합니다.

1. **대기 중인 ID 표시.** 디바이스가 ID를 등록한 후(아래 1단계와 2단계) **아이덴티티**로 이동하여 **대기 중**을 선택합니다.
2. **ID 열기.** 대기 중인 ID를 <span class="sg-d">클릭</span><span class="sg-p">탭</span>하여 엽니다.
3. **컨텍스트 검토.** **컨텍스트**를 열어 ID에 첨부된 디바이스 컨텍스트를 검토합니다.
4. **ID 승인.** <span class="sg-d">**승인**을 클릭합니다.</span><span class="sg-p">**아이덴티티 작업**을 탭한 다음 **승인**을 탭합니다.</span>
5. **다시 찾기.** **아이덴티티**로 돌아가 **승인됨**을 선택합니다. ID가 승인 목록에 있습니다.

</div>
<script type="application/json" class="sg-data">
{"screens": [
  {"nav": "Identities", "title": "아이덴티티", "body": [
    {"t": "chips", "items": ["승인됨: 2", "대기 중: 1", "거부됨: 0"], "on": 0, "hl": 1},
    {"t": "cards", "items": [
      {"name": "rover-camera", "sub": "did:scurid:0x3F2a91c7…b81D4"},
      {"name": "rover-imu", "sub": "did:scurid:0x8Ac40d1E…7c2F9"}]}],
   "phone": {"body": [
    {"t": "chips", "items": ["대기 중 1", "승인됨 2"], "on": 1, "hl": 0},
    {"t": "cards", "items": [
      {"name": "0x3F2a91c7…b81D4", "sub": "에이전트 0x7b3E90aC…41f2D · 승인됨"},
      {"name": "0x8Ac40d1E…7c2F9", "sub": "에이전트 0x7b3E90aC…41f2D · 승인됨"}]}]}},
  {"nav": "Identities", "title": "아이덴티티", "body": [
    {"t": "chips", "items": ["승인됨: 2", "대기 중: 1", "거부됨: 0"], "on": 1},
    {"t": "cards", "items": [
      {"name": "rasp4-demo-id", "sub": "did:scurid:0xe8051e21…098b0", "hl": true}]}],
   "phone": {"body": [
    {"t": "chips", "items": ["대기 중 1", "승인됨 2"], "on": 0},
    {"t": "cards", "items": [
      {"name": "0xe8051e21…098b0", "sub": "에이전트 0x7b3E90aC…41f2D · 대기 중", "hl": true}]}]}},
  {"nav": "Identities", "crumb": "아이덴티티", "title": "rasp4-demo-id", "status": "대기 중", "body": [
    {"t": "tabs", "items": ["일반 정보", "컨텍스트", "추가 정보"], "on": 1, "hl": 1},
    {"t": "text", "text": "macAddresses"},
    {"t": "table", "mono": false, "head": ["mtu", "name"], "rows": [["1500", "eth0"]]}],
   "phone": {"title": "아이덴티티", "body": [
    {"t": "rows", "items": [{"label": "아이덴티티 작업"}]},
    {"t": "rows", "items": [{"label": "일반 정보"}, {"label": "컨텍스트", "hl": true}, {"label": "추가 정보"}]}]}},
  {"nav": "Identities", "crumb": "아이덴티티", "title": "rasp4-demo-id", "status": "대기 중", "body": [
    {"t": "buttons", "items": [{"label": "거부"}, {"label": "승인", "primary": true, "hl": true}]},
    {"t": "tabs", "items": ["일반 정보", "컨텍스트", "추가 정보"], "on": 1},
    {"t": "text", "text": "macAddresses"},
    {"t": "table", "mono": false, "head": ["mtu", "name"], "rows": [["1500", "eth0"]]}],
   "phone": {"crumb": "아이덴티티   /   아이덴티티", "title": "아이덴티티 작업", "status": "", "body": [
    {"t": "rows", "chevron": false, "items": [{"label": "승인", "hl": true}, {"label": "거부"}]}]}},
  {"nav": "Identities", "title": "아이덴티티", "body": [
    {"t": "chips", "items": ["승인됨: 3", "대기 중: 0", "거부됨: 0"], "on": 0, "hl": 0},
    {"t": "cards", "items": [
      {"name": "rasp4-demo-id", "sub": "did:scurid:0xe8051e21…098b0"},
      {"name": "rover-camera", "sub": "did:scurid:0x3F2a91c7…b81D4"},
      {"name": "rover-imu", "sub": "did:scurid:0x8Ac40d1E…7c2F9"}]}],
   "phone": {"body": [
    {"t": "chips", "items": ["대기 중 0", "승인됨 3"], "on": 1, "hl": 1},
    {"t": "cards", "items": [
      {"name": "0xe8051e21…098b0", "sub": "에이전트 0x7b3E90aC…41f2D · 승인됨"},
      {"name": "0x3F2a91c7…b81D4", "sub": "에이전트 0x7b3E90aC…41f2D · 승인됨"}]}]}}
]}
</script>

이 튜토리얼에서는 API로 디바이스 ID를 생성하고 등록한 다음 Scurid Platform App에서 승인하는 과정을 간략하게 설명합니다.

## 1단계. ID 생성 { #step-1-generate-an-identity }

Edge Agent는 디바이스에서 직접 실행해야 하며, IoT 소프트웨어가 상호 작용할 수 있도록 gRPC 기반 API를 제공합니다. 각 에이전트가 생성한 ID를 등록하고 모니터링하려면 Scurid 백엔드가 실행 중인 위치를 에이전트에 알려 주어야 합니다.

Scurid 백엔드가 배포된 위치에 따라 해당 주소를 전달해야 합니다.

=== "온프레미스"

    Scurid 백엔드를 자체 인프라에 배포하고 관리하는 경우입니다.
    === "linux"
        ```shell
        ./scuridedgeagent-xxx-xxx --spaaddr my-server-address:443
        ``` 

    === "macos"
        ```shell
        ./scuridedgeagent-xxx-xxx --spaaddr my-server-address:443
        ```

    === "windows"
        ```shell
        ./scuridedgeagent-xxx-xxx --spaaddr my-server-address:443
        ```

=== "Managed"

    Scurid가 Scurid 백엔드를 배포하고 관리해 주는 경우입니다.
    === "linux"
        ```shell
        ./scuridedgeagent-xxx-xxx --spaaddr managed-demo.scurid.cloud:50050
        ``` 

    === "macos"
        ```shell
        ./scuridedgeagent-xxx-xxx --spaaddr managed-demo.scurid.cloud:50050
        ```

    === "windows"
        ```shell
        .\scuridedgeagent-xxx-xxx --spaaddr managed-demo.scurid.cloud:50050
        ```
에이전트는 로컬 gRPC API 세트를 제공합니다. 이 API는 10개 이상의 언어로 컴파일할 수 있습니다. 다음은 여러 프로그래밍 언어로 작성한 예제입니다.

=== "Go"

    ```golang
    
    c := api.NewScuridEdgeAgentAPIClient(conn)
	res, err := c.CreateDeviceIdentity(context.Background(), &api.CreateDeviceIdentityReq{})
    ```

=== "Python"

    ```python
    
    def createidentitydemo():
    try:
        ireq = edgeagent_pb2.CreateDeviceIdentityReq()
        req = stub.CreateDeviceIdentity(ireq)
    except grpc.RpcError as e:
        print(f'failed setting: {e.details}')
    else:
        print(req)

    ```

=== "Javascript"

    ```js
    
    (async function () {
    const response = await GRPCService.runService('CreateDeviceIdentity');
    console.log(`CreateDeviceIdentity:response=`, response);
    })();

    ```

ID를 생성하면 `did:scurid:0xe8051e21cBaD5E4BdcaA86D20d06DF2667E098b0`와 같은 공개 키가 만들어지며, 이 키는 특정 컨텍스트에서 디바이스를 고유하게 식별합니다. 

## 2단계. ID 등록 요청 전송 { #step-2-send-identity-registration-request }

`RegisterDeviceIdentity` API를 사용하면 디바이스의 IoT 소프트웨어가 위 단계에서 생성한 새 ID를 Scurid 백엔드 서버로 전송할 수 있습니다.

=== "Go"

    ```golang
    
    c := api.NewScuridEdgeAgentAPIClient(conn)
    res, err := c.RegisterDeviceIdentity(context.Background(), &api.RegisterDeviceIdentityReq{
		Did:           "did:scurid:0xe8051e21cBaD5E4BdcaA86D20d06DF2667E098b0",
		UnixTime:      time.Now().Unix(),
		DeviceName:    "rasp4-demo-id",
		DeviceContext: nil,
	})
    ```

=== "Python"

    예제는 곧 제공될 예정입니다!

=== "Javascript"

    ```js
    
    const GRPCService = require('./lib/grpc-service');
    const moment = require('moment');
    const CREATE_INDENTITY_RESPONSE = { did: 'did:scurid:0xe8051e21cBaD5E4BdcaA86D20d06DF2667E098b0' };
    const DEVICE_NAME = 'rasp4-demo-id';

    (async function () {
    const response = await GRPCService.runService('RegisterDeviceIdentity', {
    did: CREATE_INDENTITY_RESPONSE.did,
    unixTime: moment().unix() * 1000,
    deviceName: DEVICE_NAME,
    deviceContext: {}
    });
    console.log(`RegisterDeviceIdentity:response=`, response);
    })();

    ```

## 3단계. 대기 중인 ID 검토 { #step-3-review-pending-identity }

단계는 이 페이지 상단의 가이드에 있습니다.

![대기 중인 ID](img/v26-1-3/ko/identities-pending-dark.png#only-dark){ width=800 } ![대기 중인 ID](img/v26-1-3/ko/identities-pending-light.png#only-light){ width=800 }

![승인된 ID](img/v26-1-3/ko/identities-approved-dark.png#only-dark){ width=800 } ![승인된 ID](img/v26-1-3/ko/identities-approved-light.png#only-light){ width=800 }

ID와 함께 기록된 디바이스 컨텍스트는 해시되어 각 ID에 바인딩되며, ID의 제네시스 정보 역할을 합니다.

![승인된 ID의 디바이스 컨텍스트](img/v26-1-3/ko/identity-context-dark.png#only-dark){ width=800 } ![승인된 ID의 디바이스 컨텍스트](img/v26-1-3/ko/identity-context-light.png#only-light){ width=800 }

승인되면 ID의 워크플로가 완료되며, IoT 플랫폼이나 분석 플랫폼 등 다양한 플랫폼에서 사용할 수 있습니다.