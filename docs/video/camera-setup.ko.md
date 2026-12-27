---
hide:
  - navigation
  - toc
---

<div class="sg" markdown>

# 카메라 연결 { #connect-a-camera }

Edge Agent가 RTSP 카메라를 가리키도록 설정하여 비디오를 캡처하고 서명하고 전달하게 합니다.

1. **에이전트 열기.** App에서 **에이전트**를 열고 에이전트를 선택합니다.
2. **카메라 열기.** <span class="sg-d">**카메라** 탭을 엽니다.</span><span class="sg-p">**카메라**를 탭합니다.</span>
3. **캡처 활성화.** **카메라 캡처 사용**을 켭니다.
4. **카메라 입력.** [카메라 주소와 자격 증명](#camera-address-and-credentials)을 입력합니다.
5. **비디오 전달.** 비디오를 Scurid Server로 전송하려면 **캡처한 영상 전달**을 켜고 **로컬 저장 용량(MB)**를 설정합니다.
6. **설정 저장.** **카메라 설정 저장**을 <span class="sg-d">클릭</span><span class="sg-p">탭</span>합니다. App에 **카메라 설정이 저장되었습니다.**가 표시됩니다.

</div>
<script type="application/json" class="sg-data">
{"screens": [
  {"nav": "Agents", "title": "에이전트", "body": [{"t": "chips", "items": ["승인됨   3", "대기 중   0"], "on": 0}, {"t": "cards", "items": [{"name": "Line 01 Rover", "sub": "Assembly floor", "hl": true}, {"name": "Inspection arm", "sub": "Assembly floor"}, {"name": "Ground station", "sub": "Test site"}]}]},
  {"nav": "Agents", "crumb": "에이전트", "title": "Line 01 Rover", "status": "승인됨", "body": [{"t": "tabs", "items": ["개요", "일반 정보", "조직", "카메라", "영상 전송"], "on": 0, "hl": 3}], "phone": {"body": [{"t": "rows", "items": [{"label": "개요"}, {"label": "일반 정보"}, {"label": "컨텍스트"}]}, {"t": "text", "text": "데이터 및 캡처", "muted": true}, {"t": "rows", "items": [{"label": "카메라", "hl": true}, {"label": "비디오 전송"}]}]}},
  {"nav": "Agents", "crumb": "에이전트   /   Line 01 Rover", "title": "Line 01 Rover", "status": "승인됨", "body": [{"t": "tabs", "items": ["개요", "일반 정보", "조직", "카메라", "영상 전송"], "on": 3}, {"t": "text", "text": "카메라 설정"}, {"t": "switch", "label": "카메라 캡처 사용", "on": true, "hl": true}, {"t": "field", "label": "카메라 주소"}, {"t": "field", "label": "카메라 포트"}], "phone": {"crumb": "Line 01 Rover", "title": "카메라", "status": "", "body": [{"t": "text", "text": "카메라 설정"}, {"t": "switch", "label": "카메라 캡처 사용", "on": true, "hl": true}, {"t": "field", "label": "카메라 주소"}, {"t": "field", "label": "카메라 포트"}]}},
  {"nav": "Agents", "crumb": "에이전트   /   Line 01 Rover", "title": "Line 01 Rover", "status": "승인됨", "body": [{"t": "tabs", "items": ["개요", "일반 정보", "조직", "카메라", "영상 전송"], "on": 3}, {"t": "field", "label": "카메라 주소", "value": "192.0.2.10", "hl": true}, {"t": "field", "label": "카메라 포트", "value": "554"}, {"t": "field", "label": "사용자 이름", "value": "viewer"}], "phone": {"crumb": "Line 01 Rover", "title": "카메라", "status": "", "body": [{"t": "field", "label": "카메라 주소", "value": "192.0.2.10", "hl": true}, {"t": "field", "label": "카메라 포트", "value": "554"}, {"t": "field", "label": "사용자 이름", "value": "viewer"}]}},
  {"nav": "Agents", "crumb": "에이전트   /   Line 01 Rover", "title": "Line 01 Rover", "status": "승인됨", "body": [{"t": "tabs", "items": ["개요", "일반 정보", "조직", "카메라", "영상 전송"], "on": 3}, {"t": "field", "label": "비밀번호", "value": "••••••••"}, {"t": "switch", "label": "캡처한 영상 전달", "on": true, "hl": true}, {"t": "field", "label": "로컬 저장 용량(MB)", "value": "2048"}], "phone": {"crumb": "Line 01 Rover", "title": "카메라", "status": "", "body": [{"t": "field", "label": "비밀번호", "value": "••••••••"}, {"t": "switch", "label": "캡처한 영상 전달", "on": true, "hl": true}, {"t": "field", "label": "로컬 저장 용량(MB)", "value": "2048"}]}},
  {"nav": "Agents", "crumb": "에이전트   /   Line 01 Rover", "title": "Line 01 Rover", "status": "승인됨", "body": [{"t": "tabs", "items": ["개요", "일반 정보", "조직", "카메라", "영상 전송"], "on": 3}, {"t": "switch", "label": "캡처한 영상 전달", "on": true}, {"t": "field", "label": "로컬 저장 용량(MB)", "value": "2048"}, {"t": "buttons", "items": [{"label": "카메라 설정 저장", "primary": true, "hl": true}]}], "phone": {"crumb": "Line 01 Rover", "title": "카메라", "status": "", "body": [{"t": "switch", "label": "캡처한 영상 전달", "on": true}, {"t": "field", "label": "로컬 저장 용량(MB)", "value": "2048"}, {"t": "buttons", "items": [{"label": "카메라 설정 저장", "primary": true, "hl": true}]}]}}
]}
</script>

!!! warning "베타"
    v26.1.3 베타 빌드에서 사용할 수 있습니다. 정식 출시 전에 세부 사항이 변경될 수 있습니다.

설정을 마치면 에이전트가 카메라에서 비디오를 가져와 각 화면에 디바이스 ID로 서명한 후 Scurid Server로 전송합니다.

## 시작하기 전에 { #before-you-begin }

- 에이전트가 승인되어 Scurid Server에 연결되어 있어야 합니다.
- 카메라가 RTSP를 제공하고, 에이전트를 실행하는 디바이스가 카메라의 주소와 포트에 접근할 수 있어야 합니다. Scurid Server는 카메라에 연결하지 않습니다.
- 카메라가 [지원되는 코덱](#supported-codecs) 중 하나를 TCP로 전송해야 합니다.
- 비디오를 전달하려면 아직 서버에 도달하지 않은 비디오를 보관할 패키지 디렉터리가 에이전트에 필요합니다. 에이전트는 `-pkg` 플래그로 설정된 디렉터리를 사용합니다. [에이전트 플래그](../agent/flags.md)를 참조하세요.

## 카메라 캡처 활성화 { #enable-camera-capture }

단계는 이 페이지 상단의 가이드에 있습니다. 5단계는 [캡처한 비디오 전달](#forward-captured-video)을 참조하세요.

iPhone 및 iPad에서는 **에이전트** 탭에서 에이전트를 열고 **카메라**를 탭합니다.

저장하면 App에 **카메라 설정이 저장되었습니다.**가 표시됩니다. 에이전트는 다음에 서버에서 구성을 읽을 때 설정을 적용합니다.

캡처를 중지하려면 **카메라 캡처 사용**을 끄고 저장합니다. 에이전트는 카메라에서 읽기를 중지하고 디바이스에 저장된 카메라 비밀번호를 제거합니다. 이미 캡처되어 디바이스에서 대기 중인 비디오는 계속 서버로 전송됩니다.

## 카메라 주소와 자격 증명 { #camera-address-and-credentials }

| 필드 | 입력할 내용 |
|---|---|
| **카메라 주소** | 카메라의 IP 주소 또는 호스트 이름. 예: `192.0.2.10`. `rtsp://` 또는 `rtsps://`로 시작하고 스트림 경로를 포함하는 전체 URL을 입력할 수도 있습니다. 예: `rtsp://192.0.2.10/stream1`. 스킴이 없는 주소는 `rtsp://`로 처리됩니다. |
| **카메라 포트** | 카메라의 RTSP 포트. 1에서 65535 사이입니다. 포트가 이미 **카메라 주소**에 포함되어 있으면 비워 둡니다. 두 필드 모두에 포트를 설정하지 마세요. |
| **사용자 이름** | 카메라 스트림의 사용자 이름. 카메라가 로그인을 요구하지 않으면 비워 둡니다. |
| **비밀번호** | 카메라 스트림의 비밀번호. |

사용자 이름이나 비밀번호를 **카메라 주소** 안에 넣지 마세요. 에이전트는 자격 증명이 포함된 주소를 거부합니다.

비밀번호는 나머지 카메라 설정과 함께 에이전트로 전송됩니다. 에이전트는 이를 디바이스의 자체 파일에 저장합니다. Linux 및 기타 Unix 시스템에서는 에이전트의 사용자 계정만 이 파일을 읽을 수 있습니다. 파일은 암호화되지 않습니다.

비밀번호를 저장하면 **비밀번호** 필드에 **저장된 비밀번호(눈 아이콘을 눌러 보기)**가 표시됩니다. 삭제하려면 **저장된 비밀번호 제거**를 선택하고 **카메라 설정 저장**을 클릭합니다.

## 로컬 스토리지 용량 { #local-storage-capacity }

**로컬 저장 용량(MB)**는 카메라 데이터용으로 예약되는 디바이스 스토리지의 최대 크기입니다. 에이전트는 서버가 저장을 확인할 때까지 캡처한 비디오를 디바이스에 보관하므로, 디바이스에 연결이 없는 동안에도 캡처가 계속됩니다.

- **캡처한 영상 전달**이 켜져 있으면 이 값은 필수입니다. 0보다 커야 합니다.
- 저장된 비디오가 이 한도에 도달하면 에이전트는 캡처를 중지합니다. 저장된 비디오는 계속 전송하며, 서버가 충분한 양을 확인하여 공간이 확보되면 캡처를 재개합니다.
- 캡처가 중지된 동안 카메라가 생성한 비디오는 녹화되지 않습니다.

카메라의 비트레이트를 기준으로, 예상되는 가장 긴 연결 중단 시간을 감당할 수 있는 값을 선택하세요.

## 캡처한 비디오 전달 { #forward-captured-video }

**캡처한 영상 전달**은 연결이 가능할 때 캡처한 비디오를 Scurid Server로 전송합니다. 서버에서 비디오로 하는 모든 작업에는 전달이 필요합니다.

- [비디오 배치, 프레임 및 Merkle 증명](evidence.md)
- [녹화된 세션](playback.md)
- [라이브 뷰](live-view.md)
- [다른 시스템을 위한 RTSPS 액세스](rtsps-access.md)
- [다른 RTSP 서버로 게시](publish.md)

에이전트는 각 비디오를 한 번 업로드합니다. 확인되지 않은 비디오는 디바이스에 보관하고 연결이 끊긴 후 다시 전송합니다.

전달이 켜져 있는데 **로컬 저장 용량(MB)**가 비어 있거나 0이거나, 에이전트에 패키지 디렉터리가 없으면 에이전트는 캡처를 시작하지 않고 로그에 오류를 보고합니다.

## 지원되는 코덱 { #supported-codecs }

에이전트는 비디오만 수신합니다. 오디오는 캡처되지 않습니다.

| 코덱 | 에이전트의 캡처 및 서명 | 라이브 뷰, 녹화 재생 및 RTSP 전달 |
|---|---|---|
| H.264 | 예 | 예 |
| H.265 | 예 | 예 |
| MJPEG | 예 | 예 |
| AV1 | 예 | 아니요 |
| VP9 | 예 | 아니요 |

AV1 및 VP9 비디오는 캡처되고 서명되어 배치로 커밋되며, 해당 프레임과 증명을 검사할 수 있습니다. App에서 재생하거나 RTSP로 전달할 수는 없습니다.

## 다음 단계 { #next-steps }

- [비디오 증거 검증](evidence.md)
- [라이브 비디오 보기](live-view.md)
