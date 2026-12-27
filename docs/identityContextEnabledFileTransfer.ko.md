---
hide:
  - navigation
  - toc
---

<div class="sg" markdown>

# 디바이스에서 파일 다운로드 { #download-files-on-the-device }

디바이스가 Scurid Edge Agent를 통해 파일을 다운로드할 수 있도록 Scurid App에서 승인된 ID에 대한 파일을 스테이징합니다.

1. **ID 열기.** App에 로그인하고 **아이덴티티**에서 승인된 ID를 엽니다.
2. **업로드 대화 상자 열기.** ID 헤더의 업로드 아이콘 **파일 업로드**를 클릭합니다.
3. **폴더 선택.** **에이전트에 파일 업로드**에서 **찾아보기**를 클릭하고 폴더를 선택합니다. 이 위치의 모든 파일이 업로드됩니다.
4. **파일 업로드.** **업로드**를 클릭합니다. **업로드 완료** 대화 상자가 파일이 스테이징되었음을 확인합니다.

</div>
<script type="application/json" class="sg-data">
{"phone": false, "screens": [
  {"nav": "Identities", "title": "아이덴티티", "body": [
    {"t": "chips", "items": ["승인됨: 3", "대기 중: 0", "거부됨: 0"], "on": 0},
    {"t": "cards", "items": [
      {"name": "Line 01 Rover", "hl": true},
      {"name": "Inspection arm"},
      {"name": "Ground station"}]}]},
  {"nav": "Identities", "crumb": "아이덴티티", "title": "Line 01 Rover", "status": "승인됨", "body": [
    {"t": "buttons", "items": [{"label": "파일 업로드", "hl": true}]},
    {"t": "tabs", "items": ["일반 정보", "컨텍스트", "추가 정보"], "on": 0},
    {"t": "rows", "chevron": false, "items": [
      {"label": "에이전트 버전", "value": "v26.1.3.0"},
      {"label": "디바이스 패키지 경로", "value": "알 수 없음"}]}]},
  {"nav": "Identities", "crumb": "아이덴티티", "title": "Line 01 Rover", "status": "승인됨", "body": [
    {"t": "buttons", "items": [{"label": "파일 업로드"}]},
    {"t": "tabs", "items": ["일반 정보", "컨텍스트", "추가 정보"], "on": 0}],
   "dialog": {"title": "에이전트에 파일 업로드", "body": [
     {"t": "field", "placeholder": "파일 위치"},
     {"t": "buttons", "items": [{"label": "찾아보기", "hl": true}]},
     {"t": "text", "text": "* 이 위치의 모든 파일이 업로드됩니다", "muted": true}],
    "actions": [{"label": "업로드", "primary": true}]}},
  {"nav": "Identities", "crumb": "아이덴티티", "title": "Line 01 Rover", "status": "승인됨", "body": [
    {"t": "buttons", "items": [{"label": "파일 업로드"}]},
    {"t": "tabs", "items": ["일반 정보", "컨텍스트", "추가 정보"], "on": 0}],
   "dialog": {"title": "에이전트에 파일 업로드", "body": [
     {"t": "field", "label": "파일 위치", "value": "/home/operator/packages/"},
     {"t": "text", "text": "* 이 위치의 모든 파일이 업로드됩니다", "muted": true}],
    "actions": [{"label": "업로드", "primary": true, "hl": true}]}}
]}
</script>

Scurid 플랫폼을 사용하면 특정 ID 컨텍스트를 지정하여 IoT 엣지 디바이스에 파일을 전달할 수 있습니다. 따라서 동일한 디바이스에서도 특정 ID에 바인딩된 서로 다른 구성을 관리하고 전송할 수 있습니다! 이는 디바이스가 다양한 최종 사용자에게 서비스 형태로 공유되는 시나리오에서 고유한 기능을 제공합니다. Scurid Edge Agent는 이러한 개별 구성과 다운로드를 자동으로 처리합니다.

### 사전 요구 사항 { #pre-requisite }
1. 디바이스에서 Scurid Agent가 실행 중이어야 합니다.
2. 패키지를 다운로드할 ID가 이미 승인되어 있어야 합니다.  

## 1단계: Scurid App에서 파일 스테이징 { #step-1-stage-the-files-via-scurid-app }
단계는 이 페이지 상단의 가이드에 있습니다.

![승인된 ID](img/v26-1-3/ko/identity-general-dark.png#only-dark){ width=800 } ![승인된 ID](img/v26-1-3/ko/identity-general-light.png#only-light){ width=800 }

업로드 아이콘은 승인된 ID에만 표시됩니다. ID의 **일반 정보** 탭에 **디바이스 패키지 경로**가 표시됩니다.

## 2단계: 인증 토큰 받기 { #step-2-getting-authorized-token }
1. Scurid Edge Agent는 서버에서 모든 콘텐츠를 다운로드하는 `DownloadFiles` API 엔드포인트를 제공합니다.
2. 콘텐츠를 다운로드하려면 엔드포인트에 `authorized token`, `identity`, 그리고 선택 사항인 `path`를 전달해야 합니다. 경로를 지정하지 않으면 콘텐츠는 `-pkg` 플래그로 정의된 기본 위치에 다운로드됩니다.

=== "DownloadFiles"

    === "go"
        ```golang
        // getting the token
        conn, err := grpc.Dial(127.0.0.1:4040, grpc.WithInsecure()) // this is a local only call, because agent is running locally on the hardware
	        if err != nil {
		    panic(err)
	    }
        
	    c := scuridEdgeAgentAPI.NewScuridEdgeAgentAPIClient(conn)

        // invoke call to Scurid backend to authenticate and get the token
	    t, err := c.GetToken(context.Background(), &scuridEdgeAgentAPI.GetTokenReq{Username: "did:scurid:0xb1d528b05950687e7ba77F5E6607055E3825A1A3"})
	    if err != nil {
		    log.Errorln(err)
		    return
        }

	    ctx := context.Background()

        // adding token to download the content
	    metadata.AppendToOutgoingContext(ctx, "authorization", t.GetToken())
	    res, err := c.DownloadFiles(ctx, &scuridEdgeAgentAPI.DownloadFilesReq{
		    Identity: did,
		    Path:     downloadPath,
        })

        ```
    === "JavaScript"
        ```javascript
        const path = require('path');
        const PROTO_PATH = path.resolve(__dirname, './lib/edgeagent.proto');
        const caller = require('grpc-caller');
        const client = caller('127.0.0.1:4040', PROTO_PATH, 'ScuridEdgeAgentAPI')
        const CREATE_INDENTITY_RESPONSE = { did: 'did:scurid:0xb1d528b05950687e7ba77F5E6607055E3825A1A3' };

        (async function () {
        const data = { username: CREATE_INDENTITY_RESPONSE.did };
        
        const downloadFilesReq = { identity: CREATE_INDENTITY_RESPONSE.did };
        client.downloadFiles(downloadFilesReq, (downloadFilesErr, downloadFilesRes) => {
        if (downloadFilesErr) console.error(downloadFilesErr)
        console.log(`downloadFilesRes:`, downloadFilesRes);
            });
        })();

        ```