# 라이브 비디오 보기 { #watch-live-video }

!!! warning "베타"
    v26.1.3 베타 빌드에서 사용할 수 있습니다. 정식 출시 전에 세부 사항이 변경될 수 있습니다.

App에서 에이전트의 카메라를 실시간으로 봅니다. App은 카메라에 직접 연결하는 것이 아니라, Scurid Server가 에이전트에서 수신하여 검증한 비디오를 재생합니다. 몇 초의 지연이 있을 수 있습니다.

## 시작하기 전에 { #before-you-begin }

- 카메라가 연결되어 있고 **Enable camera capture**와 **Forward captured video**가 모두 켜져 있어야 합니다. [카메라 연결](camera-setup.md)을 참조하세요.
- Scurid Server가 RTSPS 리스너를 활성화한 상태로 실행 중이고, 사용자의 컴퓨터가 공개(advertise)된 주소와 포트에 접근할 수 있어야 합니다. [서버 플래그](rtsps-access.md#server-flags)를 참조하세요.
- 카메라가 H.264, H.265 또는 MJPEG를 사용해야 합니다.

## 라이브 뷰 시작 { #start-live-view }

1. App에서 **Device Data**를 엽니다.
2. **Agent**에서 카메라를 소유한 에이전트를 선택합니다.
3. **Live view** 탭을 엽니다.
4. **App playback**에 **Available**이 표시되는지 확인합니다.
5. **Play live**를 클릭합니다.

플레이어에 **Connecting securely…**가 표시된 다음, 라이브 비디오와 함께 **Secure playback**이 표시됩니다. 재생을 끝내려면 **Stop**을 클릭합니다.

서버는 5시간 후에 재생 연결을 닫습니다. 계속하려면 **Reconnect**를 클릭합니다.

### 라이브 뷰를 사용할 수 없는 경우 { #if-live-view-is-not-available }

| 표시 내용 | 조치 |
|---|---|
| **App playback**에 **Not serving**이 표시되고 **The server is not currently serving live video.** 메시지가 나타납니다. | 서버에 이 에이전트의 현재 라이브 비디오가 없거나 RTSPS 리스너가 활성화되어 있지 않습니다. 에이전트가 온라인인지, 캡처와 전달이 켜져 있는지, 서버 플래그가 설정되어 있는지 확인합니다. 그런 다음 **Refresh source**를 클릭합니다. |
| **Live source unavailable** | App이 소스를 불러오지 못했습니다. **Refresh source**를 클릭합니다. |
| **This stream uses an unsupported codec. H.264, H.265 and MJPEG are supported.** | 카메라가 재생할 수 없는 코덱을 전송합니다. 카메라의 코덱을 변경합니다. |
| **The server certificate could not be verified. Playback stopped.** | App이 공개된 RTSPS 주소에서 제시된 인증서를 신뢰하지 않습니다. 공개된 호스트 이름이 서버 인증서와 일치하는지 확인합니다. [서버 플래그](rtsps-access.md#server-flags)를 참조하세요. |
| **No video arrived. Reconnect to try again.** | **Reconnect**를 클릭합니다. 반복되면 에이전트가 여전히 비디오를 전달하고 있는지 확인합니다. |
| 탭 이름이 **Live view · Coming soon!**으로 표시됩니다. | 이 App 빌드에는 라이브 재생이 포함되어 있지 않습니다. |

**Live view** 탭에는 다음도 표시됩니다.

- **Third-party access**: 다른 시스템이 이 비디오를 가져갈 수 있는지 여부. [다른 시스템에 액세스 권한 부여](rtsps-access.md)를 참조하세요.
- **App source · RTSPS**: App이 재생에 사용하는 주소.
- **Source settings**: 다른 시스템을 위한 액세스 설정을 엽니다.

## 게시자 상태 { #publisher-status }

**Live view** 탭에서 **Publisher status**를 클릭하면 서버가 이 에이전트의 비디오를 다른 RTSP 서버로 푸시하고 있는지 확인할 수 있습니다. 대화 상자는 **Publisher** 탭에서 열리며, 여기에서 상태를 확인하고 대상을 변경할 수 있습니다.

각 상태의 의미는 [다른 RTSP 서버로 비디오 게시](publish.md#publisher-status)를 참조하세요.
