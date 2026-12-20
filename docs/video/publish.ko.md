# 다른 RTSP 서버로 비디오 게시 { #publish-video-to-another-rtsp-server }

!!! warning "베타"
    v26.1.3 베타 빌드에서 사용할 수 있습니다. 정식 출시 전에 세부 사항이 변경될 수 있습니다.

Scurid Server가 에이전트의 비디오를 직접 운영하는 RTSP 서버(예: 비디오 관리 시스템 또는 RTSP 수집을 지원하는 미디어 서버)로 푸시하도록 합니다. 연결은 Scurid Server가 엽니다. 에이전트가 비디오를 다시 업로드하지 않으며, 서버가 사본을 하나 더 저장하지도 않습니다.

에이전트마다 하나의 대상을 설정할 수 있습니다.

## 시작하기 전에 { #before-you-begin }

- 카메라가 연결되어 있고 **Enable camera capture**와 **Forward captured video**가 모두 켜져 있어야 합니다. [카메라 연결](camera-setup.md)을 참조하세요. 둘 다 켜져 있지 않으면 App에서 게시자를 활성화할 수 없습니다.
- Scurid Server가 `-video-rtsp-publish-cidrs`로 시작되었고, 대상의 IP 주소가 나열된 범위 중 하나에 속해야 합니다. [허용되는 대상](#allowed-destinations)을 참조하세요.
- 대상이 사용자 이름이나 비밀번호 없이 RTSP 게시(ANNOUNCE 및 RECORD)를 허용해야 합니다.
- 카메라가 H.264, H.265 또는 MJPEG를 사용해야 합니다.

## 대상 설정 { #set-the-destination }

1. App에서 **Agents**를 열고 에이전트를 선택합니다.
2. **Video delivery** 탭을 엽니다.
3. **Publisher**를 클릭합니다.
4. **Destination URL**에 RTSP 서버의 주소를 입력합니다.

**Device Data**의 **Live view** 탭에서 **Publisher status**를 클릭해도 같은 설정을 열 수 있습니다.

대상은 다음 형식이어야 합니다.

```text
rtsp://203.0.113.20:8554/cameras/dock-1
```

| 규칙 | 세부 사항 |
|---|---|
| 스킴 | `rtsp://`만 허용됩니다. `rtsps://`는 허용되지 않습니다. |
| 호스트 | 숫자 IP 주소. 호스트 이름은 허용되지 않습니다. 루프백, 링크 로컬 및 멀티캐스트 주소는 거부됩니다. |
| 포트 | 필수. 1에서 65535 사이입니다. |
| 경로 | 필수. 각 경로 세그먼트에는 문자, 숫자, `-`, `.`, `_`, `~`를 사용할 수 있습니다. |
| 자격 증명 | 허용되지 않습니다. 사용자 이름, 비밀번호, 쿼리 문자열 또는 프래그먼트를 추가하지 마세요. |

대상으로 전송되는 비디오는 암호화되지 않으며 대상은 인증되지 않습니다. 신뢰할 수 있는 네트워크에서만 게시하세요.

## 게시 활성화 및 비활성화 { #enable-and-disable-publishing }

게시를 시작하려면:

1. **Destination URL**을 입력합니다.
2. **Enable publisher**를 클릭합니다.

App에 **Publisher settings saved.**가 표시되고 **Desired**가 **Enabled**로 바뀝니다. 서버가 연결을 시작합니다. 설정을 저장했다고 해서 연결이 동작한다는 것이 입증되지는 않습니다. [게시자 상태](#publisher-status)를 확인하세요.

대상을 변경하려면 **Destination URL**을 편집하고 **Save destination**을 클릭합니다. 서버는 현재 연결을 중지하고 새 주소에 연결합니다.

게시를 중지하려면 **Disable publisher**를 클릭합니다. 서버는 연결을 닫고 저장된 대상을 지웁니다.

게시자 설정은 서버에 저장됩니다. 서버가 재시작되면 서버는 게시자가 활성화된 모든 에이전트에 대해 게시를 재개합니다.

대상은 App 재생에 사용되지 않으며, 대상을 저장해도 카메라 설정이나 [서드파티 액세스 모드](rtsps-access.md)는 변경되지 않습니다.

## 게시자 상태 { #publisher-status }

**Publisher** 탭에는 두 가지 값이 표시됩니다. 값을 업데이트하려면 **Refresh status**를 클릭합니다.

- **Desired**는 사용자가 구성한 값으로, **Enabled** 또는 **Disabled**입니다.
- **Effective**는 서버가 현재 하고 있는 동작입니다.

| Effective | 의미 |
|---|---|
| **Disabled** | 게시가 꺼져 있습니다. |
| **Starting** | 서버가 에이전트의 라이브 비디오를 기다리고 있거나 대상에 연결하는 중입니다. |
| **Publishing** | 서버가 연결되어 비디오를 전송하고 있습니다. |
| **Retrying** | 연결이 실패했거나 중단되었습니다. 서버는 시도 사이에 1초에서 최대 30초까지 기다리며 자동으로 재시도합니다. |
| **Error** | 게시가 활성화되어 있지만 서버에서 실행되고 있지 않습니다. 다시 시작하려면 **Save destination**을 클릭합니다. |

버튼 아래의 메시지에 더 자세한 내용이 표시됩니다. 예: `waiting for verified live video` 또는 `RTSP publisher interrupted; retrying`. 메시지에는 대상 URL이 절대 포함되지 않습니다.

상태가 **Starting**에 머물러 있으면 서버에 해당 에이전트의 라이브 비디오가 없는 것입니다. 에이전트가 온라인인지, 캡처와 전달이 켜져 있는지 확인하세요. **Retrying**에 머물러 있으면 대상이 실행 중인지, Scurid Server에서 접근할 수 있는지, 해당 경로에서 인증 없는 RTSP 게시를 허용하는지 확인하세요.

## 허용되는 대상 { #allowed-destinations }

서버는 서버 운영자가 허용한 IP 범위로만 게시합니다. `-video-rtsp-publish-cidrs` 플래그에 쉼표로 구분된 CIDR 범위 목록을 지정하여 설정합니다.

```bash
-video-rtsp-publish-cidrs 203.0.113.0/24,10.50.0.0/16
```

- 플래그가 설정되지 않으면 어떤 에이전트에도 게시자를 활성화할 수 없습니다.
- 범위를 벗어난 대상을 입력하면 App에 **The server rejected these settings. Check the values and try again.**이 표시됩니다.
- 목록의 범위가 유효한 CIDR이 아니면 서버가 시작되지 않습니다.

!!! warning "목록을 좁히기 전에 게시자를 비활성화하세요"
    서버는 시작할 때 활성화된 모든 게시자를 복원합니다. 활성화된 게시자의 대상이 더 이상 허용된 범위에 속하지 않으면 서버가 시작되지 않습니다. 범위나 플래그를 제거하기 전에, 해당 범위로 게시하는 각 에이전트에 대해 **Disable publisher**를 클릭하세요.

다른 비디오 플래그는 [서버 플래그](rtsps-access.md#server-flags)를 참조하세요.
