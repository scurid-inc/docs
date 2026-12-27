# 에이전트의 런타임 플래그 보기 { #view-an-agents-runtime-flags }

!!! warning "베타"
    v26.1.3 베타 빌드에서 사용할 수 있습니다. 정식 출시 전에 세부 사항이 변경될 수 있습니다.

Edge Agent가 현재 어떤 플래그로 실행 중인지 에이전트가 직접 보고한 내용으로 확인합니다. 디바이스에 로그인하지 않고도 디바이스가 어떻게 시작되었는지 확인할 때 사용합니다.

## 시작하기 전에 { #before-you-begin }

- 에이전트가 승인되어 있어야 합니다. 에이전트는 승인된 후에만 플래그를 보고합니다.
- 에이전트가 서버의 MQTT 포트(기본값 `8883`)에 접근할 수 있어야 합니다. [포트](../reference/ports.md)를 참조하세요.

## 런타임 플래그 열기 { #open-the-runtime-flags }

1. **Agents**로 이동하여 에이전트를 엽니다.
2. 헤더의 에이전트 이름 아래에서 **Flags**를 클릭합니다.

**Runtime flags** 패널이 열리고 **FLAG**와 **VALUE**로 구성된 표가 플래그 이름순으로 표시됩니다. 이 패널은 읽기 전용입니다. 플래그를 변경하려면 디바이스에서 새 값으로 에이전트를 다시 시작하세요.

패널을 닫으려면 **Flags**를 다시 클릭하거나 닫기 버튼을 클릭합니다.

iPhone 및 iPad에서는 **Agents** 탭에서 에이전트를 열고 **Flags**를 탭합니다.

![Agent details](../img/v26-1-3/ios-agent-detail-dark.png#only-dark){ width=260 }![Agent details](../img/v26-1-3/ios-agent-detail-light.png#only-light){ width=260 }
![Runtime flags](../img/v26-1-3/ios-agent-flags-dark.png#only-dark){ width=260 }![Runtime flags](../img/v26-1-3/ios-agent-flags-light.png#only-light){ width=260 }

## 보고되는 내용 { #what-is-reported }

에이전트는 자신이 허용하는 모든 명령줄 플래그를 현재 적용 중인 값과 함께 보고합니다. 설정하지 않은 플래그는 기본값으로 나열됩니다. 빈 값은 `""`로 표시됩니다.

예:

| FLAG | VALUE |
|---|---|
| `address` | `localhost` |
| `name` | `gateway01` |
| `port` | `:4040` |
| `spaaddr` | `scurid.example.com:443` |
| `syncrate` | `10s` |

값은 에이전트가 시작될 때의 상태로 표시됩니다. `mode`와 `otainagent`는 명령줄에 전달된 값을 보여 주며, 현재 어떤 프로세스가 OTA 업데이트를 처리하고 있는지를 나타내지는 않습니다.

각 플래그의 역할은 [에이전트 플래그](../agent/flags.md)를 참조하세요.

패널 하단의 줄에는 에이전트가 마지막으로 보고한 시각이 UTC로 표시됩니다.

| 패널 표시 | 의미 |
|---|---|
| 날짜 및 시간과 함께 **Last reported** | 값은 에이전트의 가장 최근 보고에서 가져온 것입니다. |
| **No flag report yet** 및 **Awaiting first report** | 서버에 이 에이전트의 보고가 없습니다. 에이전트가 오프라인이거나, 아직 승인되지 않았거나, 플래그를 보고하지 않는 버전을 실행 중일 수 있습니다. |
| **No flags defined** | 에이전트가 빈 목록을 보고했습니다. |

## 값이 업데이트되는 시점 { #when-the-values-update }

에이전트는 다음 시점에 보고를 보냅니다.

- 승인된 후
- 시작할 때마다
- 서버에 다시 연결할 때마다

서버는 각 에이전트의 최신 보고를 보관하므로 현재 오프라인인 에이전트의 플래그도 볼 수 있습니다.

패널이 열려 있는 동안 보고가 도착하면 표가 그 자리에서 업데이트되고, 추가되거나 변경된 행이 몇 초 동안 강조 표시됩니다.
