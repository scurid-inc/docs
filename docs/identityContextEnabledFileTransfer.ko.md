Scurid 플랫폼을 사용하면 특정 ID 컨텍스트를 지정하여 IoT 엣지 디바이스에 파일을 전달할 수 있습니다. 따라서 동일한 디바이스에서도 특정 ID에 바인딩된 서로 다른 구성을 관리하고 전송할 수 있습니다! 이는 디바이스가 다양한 최종 사용자에게 서비스 형태로 공유되는 시나리오에서 고유한 기능을 제공합니다. Scurid Edge Agent는 이러한 개별 구성과 다운로드를 자동으로 처리합니다.

### 사전 요구 사항 { #pre-requisite }
1. 디바이스에서 Scurid Agent가 실행 중이어야 합니다.
2. 패키지를 다운로드할 ID가 이미 승인되어 있어야 합니다.  

## 1단계: Scurid App에서 파일 스테이징 { #step-1-stage-the-files-via-scurid-app }
1. App에 로그인하고 원하는 승인된 ID로 이동합니다 ![승인된 ID](img/v26-1-3/identity-general-dark.png#only-dark){ width=800 } ![승인된 ID](img/v26-1-3/identity-general-light.png#only-light){ width=800 }
2. 컨텍스트 메뉴를 클릭하여 경로를 추가합니다 ![컨텍스트 메뉴 - 경로 추가](img/contextMenuAddPath.png){ width=800 }
추가된 경로는 ID 카드에 표시됩니다  ![컨텍스트 메뉴 - 경로 추가](img/approvedIdentityWithPath.png){ width=800 }
3. 컨텍스트 메뉴를 다시 클릭하고 Upload Package 옵션을 클릭하여 파일을 업로드하고 스테이징합니다 ![컨텍스트 메뉴 - 경로 추가](img/uploadPackage.png){ width=800 }
4. 완료되었습니다.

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