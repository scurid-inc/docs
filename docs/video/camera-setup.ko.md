# 카메라 연결 { #connect-a-camera }

!!! warning "베타"
    v26.1.3 베타 빌드에서 사용할 수 있습니다. 정식 출시 전에 세부 사항이 변경될 수 있습니다.

Edge Agent가 RTSP 카메라를 가리키도록 설정하여 비디오를 캡처하고 서명하고 전달하게 합니다. 설정을 마치면 에이전트가 카메라에서 비디오를 가져와 각 화면에 디바이스 ID로 서명한 후 Scurid Server로 전송합니다.

## 시작하기 전에 { #before-you-begin }

- 에이전트가 승인되어 Scurid Server에 연결되어 있어야 합니다.
- 카메라가 RTSP를 제공하고, 에이전트를 실행하는 디바이스가 카메라의 주소와 포트에 접근할 수 있어야 합니다. Scurid Server는 카메라에 연결하지 않습니다.
- 카메라가 [지원되는 코덱](#supported-codecs) 중 하나를 TCP로 전송해야 합니다.
- 비디오를 전달하려면 아직 서버에 도달하지 않은 비디오를 보관할 패키지 디렉터리가 에이전트에 필요합니다. 에이전트는 `-pkg` 플래그로 설정된 디렉터리를 사용합니다. [에이전트 플래그](../agent/flags.md)를 참조하세요.

## 카메라 캡처 활성화 { #enable-camera-capture }

1. App에서 **Agents**를 열고 에이전트를 선택합니다.
2. **Camera** 탭을 엽니다.
3. **Enable camera capture**를 켭니다.
4. [카메라 주소와 자격 증명](#camera-address-and-credentials)을 입력합니다.
5. 비디오를 Scurid Server로 전송하려면 **Forward captured video**를 켜고 **Local storage capacity (MB)**를 설정합니다. [캡처한 비디오 전달](#forward-captured-video)을 참조하세요.
6. **Save camera settings**를 클릭합니다.

App에 **Camera settings saved.**가 표시됩니다. 에이전트는 다음에 서버에서 구성을 읽을 때 설정을 적용합니다.

캡처를 중지하려면 **Enable camera capture**를 끄고 저장합니다. 에이전트는 카메라에서 읽기를 중지하고 디바이스에 저장된 카메라 비밀번호를 제거합니다. 이미 캡처되어 디바이스에서 대기 중인 비디오는 계속 서버로 전송됩니다.

## 카메라 주소와 자격 증명 { #camera-address-and-credentials }

| 필드 | 입력할 내용 |
|---|---|
| **Camera address** | 카메라의 IP 주소 또는 호스트 이름. 예: `192.0.2.10`. `rtsp://` 또는 `rtsps://`로 시작하고 스트림 경로를 포함하는 전체 URL을 입력할 수도 있습니다. 예: `rtsp://192.0.2.10/stream1`. 스킴이 없는 주소는 `rtsp://`로 처리됩니다. |
| **Camera port** | 카메라의 RTSP 포트. 1에서 65535 사이입니다. 포트가 이미 **Camera address**에 포함되어 있으면 비워 둡니다. 두 필드 모두에 포트를 설정하지 마세요. |
| **Username** | 카메라 스트림의 사용자 이름. 카메라가 로그인을 요구하지 않으면 비워 둡니다. |
| **Password** | 카메라 스트림의 비밀번호. |

사용자 이름이나 비밀번호를 **Camera address** 안에 넣지 마세요. 에이전트는 자격 증명이 포함된 주소를 거부합니다.

비밀번호는 나머지 카메라 설정과 함께 에이전트로 전송됩니다. 에이전트는 이를 디바이스의 자체 파일에 저장합니다. Linux 및 기타 Unix 시스템에서는 에이전트의 사용자 계정만 이 파일을 읽을 수 있습니다. 파일은 암호화되지 않습니다.

비밀번호를 저장하면 **Password** 필드에 **Saved password (tap the eye to view)**가 표시됩니다. 삭제하려면 **Remove saved password**를 선택하고 **Save camera settings**를 클릭합니다.

## 로컬 스토리지 용량 { #local-storage-capacity }

**Local storage capacity (MB)**는 카메라 데이터용으로 예약되는 디바이스 스토리지의 최대 크기입니다. 에이전트는 서버가 저장을 확인할 때까지 캡처한 비디오를 디바이스에 보관하므로, 디바이스에 연결이 없는 동안에도 캡처가 계속됩니다.

- **Forward captured video**가 켜져 있으면 이 값은 필수입니다. 0보다 커야 합니다.
- 저장된 비디오가 이 한도에 도달하면 에이전트는 캡처를 중지합니다. 저장된 비디오는 계속 전송하며, 서버가 충분한 양을 확인하여 공간이 확보되면 캡처를 재개합니다.
- 캡처가 중지된 동안 카메라가 생성한 비디오는 녹화되지 않습니다.

카메라의 비트레이트를 기준으로, 예상되는 가장 긴 연결 중단 시간을 감당할 수 있는 값을 선택하세요.

## 캡처한 비디오 전달 { #forward-captured-video }

**Forward captured video**는 연결이 가능할 때 캡처한 비디오를 Scurid Server로 전송합니다. 서버에서 비디오로 하는 모든 작업에는 전달이 필요합니다.

- [비디오 배치, 프레임 및 Merkle 증명](evidence.md)
- [녹화된 세션](playback.md)
- [라이브 뷰](live-view.md)
- [다른 시스템을 위한 RTSPS 액세스](rtsps-access.md)
- [다른 RTSP 서버로 게시](publish.md)

에이전트는 각 비디오를 한 번 업로드합니다. 확인되지 않은 비디오는 디바이스에 보관하고 연결이 끊긴 후 다시 전송합니다.

전달이 켜져 있는데 **Local storage capacity (MB)**가 비어 있거나 0이거나, 에이전트에 패키지 디렉터리가 없으면 에이전트는 캡처를 시작하지 않고 로그에 오류를 보고합니다.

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
