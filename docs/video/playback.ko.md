# 녹화된 세션 재생 { #play-recorded-sessions }

!!! warning "베타"
    v26.1.3 베타 빌드에서 사용할 수 있습니다. 정식 출시 전에 세부 사항이 변경될 수 있습니다.

시간 범위로 녹화를 찾아 App에서 재생합니다. 녹화된 세션은 카메라에서 이어진 하나의 연속 녹화입니다. 에이전트가 카메라에 연결할 때마다 새 세션이 시작됩니다.

## 시작하기 전에 { #before-you-begin }

- 카메라가 연결되어 있고 **Forward captured video**가 켜져 있어야 합니다. [카메라 연결](camera-setup.md)을 참조하세요.
- Scurid Server가 RTSPS 리스너를 활성화한 상태로 실행 중이어야 합니다. App은 이 리스너를 통해 녹화를 재생합니다. [서버 플래그](rtsps-access.md#server-flags)를 참조하세요.
- 카메라가 H.264, H.265 또는 MJPEG를 사용해야 합니다. 다른 코덱의 녹화는 목록에 표시되지만 재생할 수 없습니다.

## 세션 찾기 { #find-a-session }

1. App에서 **Device Data**를 엽니다.
2. **Agent**에서 카메라를 소유한 에이전트를 선택합니다.
3. **Recorded sessions** 탭을 엽니다.

    App에 해당 에이전트의 녹화된 세션이 모두 나열됩니다.

4. 목록을 좁히려면 **From · UTC**에 시작 시간을, **Until · UTC (exclusive)**에 종료 시간을 입력합니다. `YYYY-MM-DD HH:MM:SS` 형식을 사용하거나 달력 아이콘을 클릭하여 날짜와 시간을 선택합니다. 한쪽에 제한을 두지 않으려면 해당 필드를 비워 둡니다.
5. **Apply range**를 클릭합니다.

모든 시간은 UTC입니다. 목록에는 범위와 겹치는 모든 세션이 표시되며, **Applied range**에는 적용 중인 범위가 표시됩니다. 모든 세션을 다시 나열하려면 **Clear range**를 클릭합니다.

각 세션 행에는 다음이 표시됩니다.

- 세션 ID와 시작 및 종료 시간. **Open**은 종료 시간이 아직 보고되지 않았음을 의미합니다.
- [검증 상태](#verification-status).
- 코덱, 세션 상태, [갭](#gaps-and-continuity) 요약.

목록 위의 타임라인에는 범위 내의 세션이 표시됩니다. 파란색은 종료된 세션, 보라색은 갭이 있는 세션, 호박색은 누락된 미디어입니다.

### 종료 시점을 알 수 없는 이전 세션 { #older-sessions-with-no-known-end }

세션이 **From** 이전에 시작되었고 종료 시간을 보고하지 않은 경우, App은 해당 세션이 지정한 범위 안에서 녹화되었는지 확인할 수 없습니다. 이러한 세션은 **Older sessions · end not known** 아래에 별도로 나열됩니다. 범위 일치 결과와 범위 재생에서는 제외됩니다. 하나씩 열어 볼 수는 있습니다.

## 세션 또는 범위 재생 { #play-a-session-or-a-range }

세션 하나를 재생하려면:

1. 세션 행에서 **Open session**을 클릭합니다.
2. **Play session**을 클릭합니다.

적용된 범위의 모든 내용을 재생하려면:

1. 목록에 **All matching sessions received**가 표시될 때까지 기다립니다.
2. **Play selected range**를 클릭합니다.

    App은 일치하는 세션을 범위 내로 한정하여 시간순으로 재생합니다. 플레이어에는 재생 중인 부분이 표시됩니다. 예: **Selected range · part 2 of 5**.

재생을 끝내려면 **Stop**을 클릭합니다. 재생이 끝에 도달하면 플레이어에 **Playback finished.**가 표시됩니다.

연결하는 동안 플레이어에 **Connecting securely…**가 표시된 다음 **Secure playback**이 표시됩니다. 연결이 끊기면 **Reconnect**를 클릭합니다.

## 갭과 연속성 { #gaps-and-continuity }

App은 누락된 미디어를 건너뛰어 비디오를 이어 붙이지 않습니다. 영상이 누락되었음을 알 수 있도록 재생은 각 갭에서 멈춥니다.

| 표시 내용 | 의미 |
|---|---|
| **No gaps reported** | 세션 내에서 누락된 미디어가 감지되지 않았습니다. |
| **N known gaps** | 나열된 구간에서 미디어가 누락되었습니다. 세션 페이지의 **Continuity** 아래에 각 갭의 시작과 끝이 나열됩니다. |
| **Gaps reported · timing unavailable** | 미디어가 누락되었지만 구간을 알 수 없습니다. 이 세션은 재생되지 않습니다. |
| **Recovery not known** | 갭의 시작은 있지만 끝을 알 수 없습니다. |
| **Incomplete tail** | 화면 도중에 녹화가 끝났습니다. 재생은 마지막으로 완전한 화면 다음에 멈춥니다. |
| **Incomplete** | 세션에 누락된 미디어가 있습니다. |
| **Estimated timing** | 카메라가 시계를 보고하지 않아 시간이 에이전트가 비디오를 수신한 시점을 기준으로 합니다. 시간은 `≈`로 표시됩니다. |

재생 중:

- 세션 내의 갭에서는 플레이어에 누락된 구간과 함께 **Playback stopped at a gap**이 표시됩니다. 다음으로 사용 가능한 부분을 재생하려면 **Continue after gap**을 클릭합니다.
- 범위 내의 두 세션 사이에서는 플레이어가 멈추고 해당 구간에 대해 반환된 세션이 없다고 알립니다. **Continue after gap**을 클릭합니다.
- 녹화가 선택한 종료 시점 전에 끝나면 플레이어에 **Recording ended before the selected boundary. Remaining media may be missing.**이 표시됩니다. 이어지는 부분이 더 있으면 **Continue to next part**를 클릭합니다.

두 세션 사이의 시간은 에이전트가 캡처하지 않은 시간입니다. 예를 들어 카메라에 접근할 수 없었거나 [로컬 스토리지 용량](camera-setup.md#local-storage-capacity)이 가득 찬 경우입니다.

## 검증 상태 { #verification-status }

각 세션에는 화면에 대한 증거를 요약하는 상태가 있습니다.

| 상태 | 의미 |
|---|---|
| **Merkle committed** | 사용 가능한 모든 화면이 검증되었고 커밋된 배치에 포함되어 있습니다. |
| **Frames verified** | 사용 가능한 모든 화면이 검증되었습니다. 일부 배치는 아직 커밋되지 않았습니다. |
| **Partially verified** | 일부 화면이 아직 개별적으로 검증되지 않았습니다. 검증된 화면만 재생할 수 있습니다. 누락된 미디어는 갭으로 표시됩니다. |
| **Verification not reported** | 서버가 상태를 보고하지 않았습니다. |

상태는 세션 전체에 대한 요약입니다. 각 프레임에 대한 증명이 아닙니다. 단일 프레임의 증거를 보려면 [비디오 배치](evidence.md#video-batches)를 사용하세요.

세션 페이지에는 다음도 표시됩니다.

| 필드 | 의미 |
|---|---|
| **Session state** | **Ended**, **Open · end not known** 또는 **End not finalized**. |
| **Continuity** | 갭 요약과 알려진 갭의 목록. |
| **Video codecs** | 녹화에 포함된 코덱. |
| **Camera media ID** | 에이전트에서의 카메라 스트림 식별자. |

상태를 다시 불러오려면 **Refresh session**을 클릭합니다. 재생 중에 세션의 갭이 변경되면 재생이 멈추고 새로 고침을 요청합니다.
