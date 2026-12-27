---
hide:
  - navigation
  - toc
---

<div class="sg" markdown>

# 다른 시스템에 비디오 액세스 권한 부여 { #give-another-system-access-to-video }

서드파티 플레이어나 레코더가 RTSPS를 통해 에이전트의 비디오를 가져갈 수 있도록 합니다.

1. **에이전트 열기.** App에서 **에이전트**를 열고 에이전트를 선택합니다.
2. **영상 전송 열기.** <span class="sg-d">**영상 전송** 탭을 엽니다.</span><span class="sg-p">**비디오 전송**을 탭합니다.</span>
3. **주소 찾기.** **소스 액세스**에 그대로 있습니다. **앱 RTSPS URL**은 라이브 소스의 RTSPS 주소입니다.
4. **모드 선택.** **서드파티 액세스**에서 **전용 자격 증명**을 선택합니다.
5. **액세스 활성화.** **전용 액세스 사용**을 <span class="sg-d">클릭</span><span class="sg-p">탭</span>합니다.
6. **자격 증명 저장.** **이 자격 증명을 저장하십시오** 대화 상자에서 **사용자 이름 복사**와 **비밀번호 복사**를 <span class="sg-d">클릭</span><span class="sg-p">탭</span>하고 두 값을 안전한 곳에 보관합니다.
7. **대화 상자 닫기.** **저장했습니다**를 <span class="sg-d">클릭</span><span class="sg-p">탭</span>합니다. 비밀번호는 한 번만 표시됩니다.

</div>
<script type="application/json" class="sg-data">
{"screens": [
  {"nav": "Agents", "title": "에이전트", "body": [{"t": "chips", "items": ["승인됨   3", "대기 중   0"], "on": 0}, {"t": "cards", "items": [{"name": "Line 01 Rover", "sub": "Assembly floor", "hl": true}, {"name": "Inspection arm", "sub": "Assembly floor"}, {"name": "Ground station", "sub": "Test site"}]}]},
  {"nav": "Agents", "crumb": "에이전트", "title": "Line 01 Rover", "status": "승인됨", "body": [{"t": "tabs", "items": ["개요", "일반 정보", "조직", "카메라", "영상 전송"], "on": 0, "hl": 4}], "phone": {"body": [{"t": "rows", "items": [{"label": "개요"}, {"label": "일반 정보"}, {"label": "컨텍스트"}]}, {"t": "text", "text": "데이터 및 캡처", "muted": true}, {"t": "rows", "items": [{"label": "카메라"}, {"label": "비디오 전송", "hl": true}]}]}},
  {"nav": "Agents", "crumb": "에이전트   /   Line 01 Rover", "title": "Line 01 Rover", "status": "승인됨", "body": [{"t": "tabs", "items": ["개요", "일반 정보", "조직", "카메라", "영상 전송"], "on": 4}, {"t": "tabs", "items": ["소스 액세스", "퍼블리셔"], "on": 0, "hl": 0}, {"t": "chips", "items": ["앱: 사용 가능", "서드파티: 제공 안 함"], "on": 0}, {"t": "text", "text": "앱 RTSPS URL", "muted": true}, {"t": "text", "text": "rtsps://scurid.example.com:8322/agents/<stream-id>/live", "mono": true}], "phone": {"crumb": "Line 01 Rover", "title": "비디오 전송", "status": "", "body": [{"t": "tabs", "items": ["소스 액세스", "퍼블리셔"], "on": 0, "hl": 0}, {"t": "chips", "items": ["앱: 사용 가능", "서드파티: 제공 안 함"], "on": 0}, {"t": "text", "text": "앱 RTSPS URL", "muted": true}, {"t": "text", "text": "rtsps://scurid.example.com:8322/agents/<stream-id>/live", "mono": true}]}},
  {"nav": "Agents", "crumb": "에이전트   /   Line 01 Rover", "title": "Line 01 Rover", "status": "승인됨", "body": [{"t": "tabs", "items": ["개요", "일반 정보", "조직", "카메라", "영상 전송"], "on": 4}, {"t": "tabs", "items": ["소스 액세스", "퍼블리셔"], "on": 0}, {"t": "text", "text": "서드파티 액세스"}, {"t": "buttons", "items": [{"label": "끄기", "primary": true}, {"label": "전용 자격 증명", "hl": true}, {"label": "프라이빗 / VPN"}, {"label": "제한 없음"}]}, {"t": "buttons", "items": [{"label": "소스 설정 저장", "primary": true}]}], "phone": {"crumb": "Line 01 Rover", "title": "비디오 전송", "status": "", "body": [{"t": "tabs", "items": ["소스 액세스", "퍼블리셔"], "on": 0}, {"t": "text", "text": "서드파티 액세스"}, {"t": "buttons", "items": [{"label": "끄기", "primary": true}, {"label": "전용 자격 증명", "hl": true}, {"label": "프라이빗 / VPN"}, {"label": "제한 없음"}]}, {"t": "buttons", "items": [{"label": "소스 설정 저장", "primary": true}]}]}},
  {"nav": "Agents", "crumb": "에이전트   /   Line 01 Rover", "title": "Line 01 Rover", "status": "승인됨", "body": [{"t": "tabs", "items": ["개요", "일반 정보", "조직", "카메라", "영상 전송"], "on": 4}, {"t": "tabs", "items": ["소스 액세스", "퍼블리셔"], "on": 0}, {"t": "text", "text": "서드파티 액세스"}, {"t": "buttons", "items": [{"label": "끄기"}, {"label": "전용 자격 증명", "primary": true}, {"label": "프라이빗 / VPN"}, {"label": "제한 없음"}]}, {"t": "buttons", "items": [{"label": "전용 액세스 사용", "primary": true, "hl": true}]}], "phone": {"crumb": "Line 01 Rover", "title": "비디오 전송", "status": "", "body": [{"t": "tabs", "items": ["소스 액세스", "퍼블리셔"], "on": 0}, {"t": "text", "text": "서드파티 액세스"}, {"t": "buttons", "items": [{"label": "끄기"}, {"label": "전용 자격 증명", "primary": true}, {"label": "프라이빗 / VPN"}, {"label": "제한 없음"}]}, {"t": "buttons", "items": [{"label": "전용 액세스 사용", "primary": true, "hl": true}]}]}},
  {"nav": "Agents", "crumb": "에이전트   /   Line 01 Rover", "title": "Line 01 Rover", "status": "승인됨", "body": [{"t": "tabs", "items": ["개요", "일반 정보", "조직", "카메라", "영상 전송"], "on": 4}, {"t": "tabs", "items": ["소스 액세스", "퍼블리셔"], "on": 0}, {"t": "text", "text": "서드파티 액세스"}, {"t": "buttons", "items": [{"label": "끄기"}, {"label": "전용 자격 증명", "primary": true}, {"label": "프라이빗 / VPN"}, {"label": "제한 없음"}]}, {"t": "buttons", "items": [{"label": "전용 액세스 사용", "primary": true}]}], "phone": {"crumb": "Line 01 Rover", "title": "비디오 전송", "status": "", "body": [{"t": "tabs", "items": ["소스 액세스", "퍼블리셔"], "on": 0}, {"t": "text", "text": "서드파티 액세스"}, {"t": "buttons", "items": [{"label": "끄기"}, {"label": "전용 자격 증명", "primary": true}, {"label": "프라이빗 / VPN"}, {"label": "제한 없음"}]}, {"t": "buttons", "items": [{"label": "전용 액세스 사용", "primary": true}]}]}, "dialog": {"title": "이 자격 증명을 저장하십시오", "body": [{"t": "rows", "chevron": false, "items": [{"label": "사용자 이름", "value": "viewer-4f2a9c"}, {"label": "비밀번호", "value": "sample-password"}]}, {"t": "buttons", "items": [{"label": "사용자 이름 복사", "hl": true}, {"label": "비밀번호 복사"}]}], "actions": [{"label": "저장했습니다", "primary": true}]}},
  {"nav": "Agents", "crumb": "에이전트   /   Line 01 Rover", "title": "Line 01 Rover", "status": "승인됨", "body": [{"t": "tabs", "items": ["개요", "일반 정보", "조직", "카메라", "영상 전송"], "on": 4}, {"t": "tabs", "items": ["소스 액세스", "퍼블리셔"], "on": 0}, {"t": "text", "text": "서드파티 액세스"}, {"t": "buttons", "items": [{"label": "끄기"}, {"label": "전용 자격 증명", "primary": true}, {"label": "프라이빗 / VPN"}, {"label": "제한 없음"}]}, {"t": "buttons", "items": [{"label": "전용 액세스 사용", "primary": true}]}], "phone": {"crumb": "Line 01 Rover", "title": "비디오 전송", "status": "", "body": [{"t": "tabs", "items": ["소스 액세스", "퍼블리셔"], "on": 0}, {"t": "text", "text": "서드파티 액세스"}, {"t": "buttons", "items": [{"label": "끄기"}, {"label": "전용 자격 증명", "primary": true}, {"label": "프라이빗 / VPN"}, {"label": "제한 없음"}]}, {"t": "buttons", "items": [{"label": "전용 액세스 사용", "primary": true}]}]}, "dialog": {"title": "이 자격 증명을 저장하십시오", "body": [{"t": "rows", "chevron": false, "items": [{"label": "사용자 이름", "value": "viewer-4f2a9c"}, {"label": "비밀번호", "value": "sample-password"}]}, {"t": "buttons", "items": [{"label": "사용자 이름 복사"}, {"label": "비밀번호 복사"}]}], "actions": [{"label": "저장했습니다", "primary": true, "hl": true}]}}
]}
</script>

!!! warning "베타"
    v26.1.3 베타 빌드에서 사용할 수 있습니다. 정식 출시 전에 세부 사항이 변경될 수 있습니다.

다른 시스템은 카메라나 디바이스가 아니라 Scurid Server에 연결합니다. 에이전트마다 고정된 주소를 가진 라이브 소스가 하나씩 있습니다.

## 시작하기 전에 { #before-you-begin }

- 카메라가 연결되어 있고 **카메라 캡처 사용**과 **캡처한 영상 전달**이 모두 켜져 있어야 합니다. [카메라 연결](camera-setup.md)을 참조하세요.
- Scurid Server가 필요한 리스너를 활성화한 상태로 실행 중이어야 합니다. [서버 플래그](#server-flags)를 참조하세요.
- 다른 시스템이 서버의 공개(advertise)된 주소와 포트에 접근할 수 있고 RTSP over TCP를 지원해야 합니다.
- 카메라가 H.264, H.265 또는 MJPEG를 사용해야 합니다.

## RTSPS 주소 { #the-rtsps-address }

단계는 이 페이지 상단의 가이드에 있습니다. 1~3단계에서 **소스 액세스**를 엽니다.

iPhone 및 iPad에서는 **에이전트** 탭에서 에이전트를 열고 **영상 전송**을 탭합니다.

**디바이스 데이터**의 **라이브 보기** 탭에서 **소스 설정**을 클릭해도 같은 설정을 열 수 있습니다.

페이지에는 다음이 표시됩니다.

| 필드 | 의미 |
|---|---|
| **앱: 사용 가능** / **앱: 제공 안 함** | 서버가 RTSPS 리스너에서 이 에이전트의 라이브 비디오를 제공하고 있는지 여부. |
| **서드파티: 제공 중** / **서드파티: 제공 안 함** | 서드파티 액세스 모드가 켜져 있고 라이브 비디오를 사용할 수 있는지 여부. |
| **앱 RTSPS URL** | 라이브 소스의 RTSPS 주소. **사용할 수 없음**은 RTSPS 리스너가 활성화되어 있지 않음을 의미합니다. |
| **서드파티 URL** | 다른 시스템에 알려 줄 주소. 서드파티 액세스 모드를 켠 후에 나타납니다. |

주소는 다음 형식입니다.

```text
rtsps://scurid.example.com:8322/agents/<stream-id>/live
```

스트림 ID는 서버가 에이전트에 대해 생성하는 임의의 식별자입니다. 카메라가 다시 연결되거나 자격 증명을 교체해도 그대로 유지됩니다. URL에는 사용자 이름이나 비밀번호가 절대 포함되지 않습니다.

**서드파티 액세스**에서 모드 하나를 선택합니다.

| 모드 | 연결할 수 있는 대상 | 주소 |
|---|---|---|
| **끄기** | 서드파티 액세스가 없습니다. | 없음 |
| **전용 자격 증명** | 생성된 사용자 이름과 비밀번호를 제시하는 클라이언트. | `rtsps://` |
| **프라이빗 / VPN** | IP 주소가 지정한 범위에 속하는 클라이언트. 비밀번호가 없습니다. | `rtsp://` |
| **제한 없음** | RTSP 포트에 접근할 수 있는 모든 클라이언트. 비밀번호가 없습니다. | `rtsp://` |

## 전용 자격 증명으로 액세스 { #access-with-dedicated-credentials }

다른 시스템이 직접 통제하지 않는 네트워크를 통해 연결하는 경우 이 모드를 사용합니다. RTSPS 리스너가 필요합니다.

이 페이지 상단 가이드의 4~7단계에서 이 모드를 활성화합니다.

비밀번호는 한 번만 표시됩니다. 나중에 다시 확인할 수 없습니다. 분실한 경우 [자격 증명을 교체](#rotate-credentials)하세요.

다른 시스템에 **서드파티 URL**, 사용자 이름, 비밀번호의 세 가지 값을 전달합니다. 사용자 이름과 비밀번호는 해당 시스템의 자격 증명 필드에 입력하세요. URL에 넣지 마세요. 서버는 URL에 자격 증명이 포함된 요청을 거부합니다.

서버는 이 자격 증명을 RTSPS에서만 허용하며 RTSP Basic 인증을 사용합니다. 잘못된 사용자 이름이나 비밀번호를 보내는 연결은 거부됩니다. 이 자격 증명은 App 로그인 정보와 별개입니다.

FFmpeg가 설치된 컴퓨터에서 주소를 테스트하려면:

```bash
ffplay -rtsp_transport tcp "rtsps://scurid.example.com:8322/agents/<stream-id>/live"
```

서버는 TCP로만 비디오를 전달합니다. UDP 전송으로 설정된 플레이어는 연결할 수 없습니다.

## IP 범위로 제한 { #restrict-by-ip-range }

다른 시스템이 사설 네트워크나 VPN에 있고 자격 증명을 보낼 수 없는 경우 이 모드를 사용합니다. 평문 RTSP 리스너가 필요합니다.

1. **서드파티 액세스**에서 **프라이빗 / VPN**을 선택합니다.
2. **허용된 클라이언트 네트워크 · CIDR**에 클라이언트 범위를 쉼표로 구분하여 입력합니다. 예: `10.20.0.0/16, 192.168.5.14/32`.
3. **허용된 네트워크 저장**을 클릭합니다.

App에 **소스 설정이 저장되었습니다.**가 표시되고 **서드파티 URL**이 `rtsp://` 주소로 바뀝니다.

범위에 대한 규칙:

- 1개에서 64개의 범위를 입력합니다.
- 모든 항목을 프리픽스 길이가 있는 CIDR 형식으로 작성합니다. 단일 주소에는 `/32`(IPv4) 또는 `/128`(IPv6)을 붙입니다.
- 각 범위를 네트워크 형식으로 작성합니다. 예를 들어 `10.20.3.1/16`이 아니라 `10.20.0.0/16`을 사용합니다.
- 각 범위는 사설 또는 VPN 주소 블록 안에 있어야 합니다: `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`, `100.64.0.0/10` 또는 `fc00::/7`.

항목이 규칙을 위반하면 App에 **서버가 이 설정을 거부했습니다. 값을 확인한 후 다시 시도하십시오.**가 표시됩니다.

범위 안의 클라이언트는 비밀번호 없이 연결하며 비디오는 암호화되지 않습니다. 범위 밖의 클라이언트는 거부됩니다. 서버는 연결이 서버에 도착할 때의 소스 주소를 검사하므로, NAT나 프록시 뒤에 있는 클라이언트는 변환된 주소로 대조됩니다.

### 무제한 액세스 { #unrestricted-access }

**제한 없음**은 RTSP 포트에 접근할 수 있는 누구나 비밀번호나 네트워크 제한 없이 스트림을 볼 수 있게 합니다. 격리된 네트워크에서만 사용하세요. 평문 RTSP 리스너가 필요합니다.

1. **제한 없음**을 선택합니다.
2. **제한 없는 액세스 검토**를 클릭합니다.
3. 경고를 읽고 **이해했습니다 · 제한 없는 액세스 사용**을 클릭합니다.

### 서드파티 액세스 끄기 { #turn-third-party-access-off }

1. **끄기**를 선택합니다.
2. **소스 설정 저장**을 클릭합니다.

App 재생은 계속 동작합니다. 전용 자격 증명은 삭제됩니다. 나중에 **전용 자격 증명**을 다시 활성화하면 서버가 새 사용자 이름과 비밀번호를 생성합니다.

## 자격 증명 교체 { #rotate-credentials }

비밀번호가 노출되었을 가능성이 있거나 비밀번호를 분실한 경우 자격 증명을 교체합니다.

1. **소스 액세스**에서 **자격 증명 교체**를 클릭합니다. 이 버튼은 저장된 모드가 **전용 자격 증명**일 때만 나타납니다.
2. 확인 대화 상자에서 **자격 증명 교체**를 클릭합니다.
3. **이 자격 증명을 저장하십시오** 대화 상자의 새 사용자 이름과 비밀번호를 보관한 다음 **저장했습니다**를 클릭합니다.
4. 다른 시스템에 새 값을 반영합니다.

이전 비밀번호는 즉시 동작하지 않게 됩니다. 스트림 URL은 변경되지 않습니다.

## 서버 플래그 { #server-flags }

비디오 리스너는 Scurid Server에 다음 플래그를 설정하기 전까지 꺼져 있습니다. 다른 서버 플래그는 [서버 플래그](../server/flags.md)를 참조하세요.

| 플래그 | 예 | 용도 |
|---|---|---|
| `-video-rtsps-listen` | `:8322` | RTSPS 리스너가 바인딩하는 주소. App 라이브 뷰, 녹화 재생 및 **전용 자격 증명**에 필요합니다. |
| `-video-rtsps-advertise` | `scurid.example.com:8322` | App과 다른 시스템이 RTSPS 리스너에 접근할 때 사용하는 공개 `host:port`. |
| `-video-rtsp-listen` | `:8554` | 평문 RTSP 리스너가 바인딩하는 주소. **프라이빗 / VPN** 및 **제한 없음**에 필요합니다. |
| `-video-rtsp-advertise` | `scurid.example.com:8554` | 평문 RTSP 리스너의 공개 `host:port`. |
| `-video-rtsp-publish-cidrs` | `203.0.113.0/24` | 서버가 게시할 수 있는 대상. [다른 RTSP 서버로 비디오 게시](publish.md#allowed-destinations)를 참조하세요. |

예를 들어 RTSPS 리스너를 활성화하려면 서버의 시작 명령에 다음 플래그를 추가합니다.

```bash
-video-rtsps-listen :8322 -video-rtsps-advertise scurid.example.com:8322
```

- 각 `listen` 플래그는 해당 `advertise` 플래그와 함께 설정하세요. 쌍 중 하나만 설정되면 서버가 시작되지 않습니다.
- advertise 값은 `host:port` 형식이어야 합니다.
- RTSPS 리스너는 서버의 기존 TLS 인증서를 사용합니다. 공개된 호스트 이름은 클라이언트에서 확인(resolve)할 수 있어야 하며 인증서와 일치해야 합니다.
- 서버는 5시간 후에 각 재생 연결을 닫습니다. 클라이언트가 다시 연결해야 합니다.

모드에 필요한 리스너가 활성화되어 있지 않으면 해당 모드의 저장이 실패하고 App에 **서버 사전 요구 사항이 충족되지 않았습니다. 에이전트와 전송 설정을 새로 고치십시오.**가 표시됩니다.
