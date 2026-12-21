# 여러 에이전트에 파일 전송 { #send-files-to-many-agents }

로컬 폴더를 한 번에 여러 에이전트로 전송합니다. 선택한 각 에이전트는 동일한 파일을 자신의 디바이스의 동일한 경로에 다운로드합니다.

에이전트 하나에 파일을 보내거나 파일 동기화의 작동 방식을 알아보려면 [파일 관리](../app/file_management.md)를 참조하세요.

## 시작하기 전에 { #before-you-begin }

- 파일이 Scurid App을 실행하는 컴퓨터의 한 폴더에 있어야 합니다.
- 폴더에는 파일만 있어야 합니다. 하위 폴더가 있는 폴더는 거부됩니다. 하위 폴더를 보내려면 먼저 아카이브로 압축합니다.
- 폴더에 비어 있지 않은 파일이 하나 이상 있어야 합니다.
- 파일을 저장할 디바이스의 경로를 알고 있어야 합니다.

!!! warning "전송하면 각 에이전트의 파일 설정이 변경됩니다"
    여기에서 선택한 다운로드 경로, **Automatic path creation** 및 **File persistence**가 선택한 모든 에이전트에 저장된 파일 설정을 대체합니다.

## 폴더 및 다운로드 경로 선택 { #choose-the-folder-and-download-path }

1. App에서 **Data > File Transfer**로 이동합니다.
2. **File location** 옆의 **Browse**를 클릭하고 전송할 폴더를 선택합니다. 경로를 직접 입력할 수도 있습니다.
3. **Download path on agent**에 에이전트가 파일을 저장할 디바이스의 경로를 입력합니다.

두 필드 모두 필수입니다.

## 자동 경로 생성 및 파일 지속성 { #automatic-path-creation-and-file-persistence }

두 개의 스위치가 에이전트의 파일 처리 방식을 제어합니다. 둘 다 기본적으로 꺼져 있습니다.

| 스위치 | 켜져 있을 때 | 꺼져 있을 때 |
|---|---|---|
| **Automatic path creation** | 다운로드 경로가 없으면 에이전트가 경로를 생성합니다. | 다운로드 경로가 디바이스에 이미 있어야 합니다. |
| **File persistence** | 파일이 서버에 유지되고 에이전트가 다운로드 경로를 서버의 파일과 동기화된 상태로 유지합니다. 디바이스에서 파일이 삭제되면 에이전트가 다시 다운로드합니다. | 에이전트가 각 파일을 한 번만 다운로드합니다. 다운로드에 성공하면 서버가 파일을 삭제합니다. |

네트워크가 불안정한 디바이스에는 **File persistence**를 켜세요.

## 에이전트 선택 { #select-agents }

1. **Select Agents for Bulk Transfer:** 아래에서 에이전트를 찾습니다. 목록을 좁히려면 **Search for agent via DID or name**에 이름이나 DID를 입력합니다.
2. 파일을 받을 각 에이전트의 확인란을 선택합니다.

각 행에는 에이전트 이름, DID, 승인 시각 및 **Current download path on agent**가 표시됩니다. 가장 최근에 승인된 에이전트가 먼저 나열됩니다.

## 전송 진행 상황 확인 { #follow-the-transfer }

1. **Start Bulk File Transfer**를 클릭합니다.

    3초 카운트다운과 함께 **Upload queued** 카드가 나타납니다. 카드에는 디바이스 수와 폴더의 전체 크기인 **Per-device payload**가 표시됩니다.

2. 아무것도 전송되기 전에 중지하려면 카드에서 **Cancel**을 클릭합니다.

카운트다운이 끝나면 App이 에이전트별로 차례대로 폴더를 업로드합니다. 마지막 업로드가 끝날 때까지 양식은 잠깁니다.

전송이 끝나면 다음 대화 상자 중 하나가 표시됩니다.

| 대화 상자 | 의미 |
|---|---|
| **Transfer Complete** | 선택한 모든 에이전트에 대해 파일이 업로드되었습니다. |
| **Transfer Finished with Errors** | 하나 이상의 에이전트가 실패했습니다. 대화 상자에 성공한 에이전트 수, 실패한 에이전트 수 및 첫 번째 오류가 표시됩니다. |

실패한 업로드는 모두 에이전트 DID 및 오류와 함께 App 로그에도 기록됩니다. 로그를 읽으려면 **Logs > App**으로 이동합니다.

대화 상자는 App에서 서버로의 업로드 결과를 보고합니다. 각 에이전트는 이후 다음에 서버와 동기화할 때 파일을 다운로드합니다.

## 문제 해결 { #troubleshooting }

| 메시지 | 조치 |
|---|---|
| **No Agents Selected** | 에이전트를 하나 이상 선택합니다. |
| **Missing Details** | **File location**과 **Download path on agent**를 모두 입력합니다. |
| **Subfolders Not Supported** | 파일만 들어 있는 폴더를 선택하거나 하위 폴더를 아카이브로 압축합니다. |
| **No Files Found** | 폴더가 비어 있거나 모든 파일이 비어 있습니다. |
| **Unable To Read Files** | **File location**의 경로가 존재하고 읽을 수 있는지 확인합니다. |
| **Invalid Selection** | 파일을 선택했습니다. 폴더를 선택하세요. |
