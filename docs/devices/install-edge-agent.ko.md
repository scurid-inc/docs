---
hide:
  - navigation
  - toc
---

<div class="sg" markdown>

# Scurid Edge Agent 설치 { #install-the-scurid-edge-agent }

디바이스에 Edge Agent를 설치하고 Scurid Server를 가리키도록 설정한 다음 App에서 승인합니다.

1. **에이전트 찾기.** 디바이스에서 에이전트가 시작된 후 Scurid App에서 **에이전트**로 이동하여 **대기 중**을 선택합니다. 에이전트는 `-name`에 전달한 이름으로 나열됩니다.
2. **에이전트 열기.** 에이전트를 <span class="sg-d">클릭</span><span class="sg-p">탭</span>하여 엽니다.
3. **에이전트 승인.** <span class="sg-d">**승인**을 클릭합니다.</span><span class="sg-p">**에이전트 작업**을 탭한 다음 **승인**을 탭합니다.</span>

</div>
<script type="application/json" class="sg-data">
{"screens": [
  {"nav": "Agents", "title": "에이전트", "body": [
    {"t": "chips", "items": ["승인됨: 3", "대기 중: 1", "폐기됨: 0"], "on": 0, "hl": 1},
    {"t": "cards", "items": [
      {"name": "Line 01 Rover", "sub": "Assembly floor"},
      {"name": "Inspection arm", "sub": "Assembly floor"},
      {"name": "Ground station", "sub": "Test site"}]}],
   "phone": {"body": [
    {"t": "chips", "items": ["대기 중 1", "승인됨 3"], "on": 1, "hl": 0},
    {"t": "cards", "items": [
      {"name": "Line 01 Rover", "sub": "0x7b3E90aC…41f2D · 승인됨"},
      {"name": "Inspection arm", "sub": "0x4c1D07e2…9aE25 · 승인됨"}]}]}},
  {"nav": "Agents", "title": "에이전트", "body": [
    {"t": "chips", "items": ["승인됨: 3", "대기 중: 1", "폐기됨: 0"], "on": 1},
    {"t": "cards", "items": [
      {"name": "gateway01", "sub": "조직 없음", "hl": true}]}],
   "phone": {"body": [
    {"t": "chips", "items": ["대기 중 1", "승인됨 3"], "on": 0},
    {"t": "cards", "items": [
      {"name": "gateway01", "sub": "0xA93d52F0…6b0C8 · 대기 중", "hl": true}]}]}},
  {"nav": "Agents", "crumb": "에이전트", "title": "gateway01", "status": "대기 중", "body": [
    {"t": "buttons", "items": [{"label": "승인", "primary": true, "hl": true}]},
    {"t": "tabs", "items": ["개요", "일반 정보", "컨텍스트"], "on": 0}],
   "phone": {"crumb": "에이전트   /   gateway01", "title": "에이전트 작업", "status": "", "body": [
    {"t": "rows", "chevron": false, "items": [{"label": "승인", "hl": true}]}]}}
]}
</script>

위 가이드는 App에서 수행하는 마지막 부분을 보여 줍니다. 그 전에 아래 단계에 따라 디바이스에 에이전트를 설치하고 시작하세요.

## 시작하기 전에 { #before-you-begin }

- Scurid Server의 주소와 포트가 필요합니다(예: `scurid.example.com:443`).
- 디바이스에서 서버로 아웃바운드 연결을 열 수 있어야 합니다. [포트](../reference/ports.md)를 참조하세요.
- 에이전트가 시작된 후 승인하려면 Scurid App에 액세스할 수 있어야 합니다.

## 지원되는 플랫폼 { #supported-platforms }

Edge Agent는 독립적으로 실행되는 단일 바이너리입니다. 다음 운영 체제와 아키텍처용 빌드가 제공됩니다.

| 운영 체제 | 아키텍처 |
|---|---|
| Linux | `amd64`, `386`, `arm64`, `arm7`, `arm6`, `arm5`, `ppc64`, `ppc64le`, `mips64`, `mips64le` |
| macOS | `amd64`, `arm64` |
| Windows | `amd64`, `386` |
| FreeBSD | `amd64`, `arm7`, `arm6`, `arm5` |
| NetBSD | `amd64`, `arm7`, `arm6`, `arm5` |
| OpenBSD | `amd64` |
| DragonFly BSD | `amd64` |

바이너리 이름은 대상 플랫폼을 따릅니다(예: `scuridedgeagent-linux-arm64` 또는 `scuridedgeagent-windows-amd64.exe`). Linux `amd64`의 경우 정적으로 링크된 빌드인 `scuridedgeagent-linux-amd64-static`도 제공됩니다.

OTA 업데이트는 Linux, macOS 및 Windows용으로 설계되었습니다.

## 에이전트 다운로드 { #download-the-agent }

1. Scurid 웹사이트의 [Getting Started](https://www.scurid.com/get-started)로 이동합니다.
2. 디바이스의 운영 체제와 아키텍처에 맞는 Edge Agent 빌드를 다운로드합니다.
3. 바이너리를 디바이스에 복사합니다.

Scurid 소프트웨어를 다운로드하면 [서비스 계약](https://www.scurid.com/service-agreement)에 동의하는 것으로 간주됩니다.

## 바이너리 실행 { #run-the-binary }

1. Linux 및 macOS에서는 바이너리에 실행 권한을 부여합니다.

    ```shell
    chmod +x scuridedgeagent-linux-arm64
    ```

2. 에이전트를 시작하고 `-spaaddr`로 서버 주소를 전달합니다.

    === "Linux"

        ```shell
        ./scuridedgeagent-linux-arm64 -spaaddr scurid.example.com:443 -name gateway01
        ```

    === "macOS"

        ```shell
        ./scuridedgeagent-darwin-arm64 -spaaddr scurid.example.com:443 -name gateway01
        ```

    === "Windows"

        ```powershell
        .\scuridedgeagent-windows-amd64.exe -spaaddr scurid.example.com:443 -name gateway01
        ```

3. 터미널을 열어 둡니다. 서비스로 실행하지 않는 한 터미널을 닫으면 에이전트가 중지됩니다.

가장 자주 설정하게 되는 플래그는 다음과 같습니다. 나머지는 [에이전트 플래그](../agent/flags.md)를 참조하세요.

| 플래그 | 기본값 | 설명 |
|---|---|---|
| `-spaaddr` | `localhost:443` | Scurid Server의 주소와 포트입니다. |
| `-name` | 비어 있음 | App에서 에이전트에 표시되는 이름입니다. 비워 두면 서버가 이름을 할당합니다. |
| `-store` | `./store` | 에이전트가 ID, 키 및 구성을 보관하는 디렉터리입니다. |
| `-pkg` | `./pkg/` | 다운로드한 파일과 업데이트 패키지를 위한 디렉터리입니다. |
| `-log` | `./log` | 로그 파일을 위한 디렉터리입니다. |
| `-syncrate` | `10s` | 에이전트가 서버에 체크인하는 주기입니다. |
| `-port` | `:4040` | 에이전트 로컬 API의 포트입니다. |
| `-address` | `localhost` | 로컬 API가 수신 대기하는 주소입니다. |

!!! warning "스토어 디렉터리를 보존하세요"
    스토어 디렉터리에는 에이전트의 ID가 들어 있습니다. 에이전트는 시작할 때마다 이 ID를 다시 사용합니다. 디렉터리를 삭제하거나 교체하면 디바이스는 ID를 잃게 됩니다. 디바이스와 함께 백업하고, 새로 등록하게 하려고 키 파일을 삭제하지 마세요.

상대 경로는 에이전트를 시작한 디렉터리를 기준으로 해석됩니다. 하나의 스토어 디렉터리에 대해서는 한 번에 하나의 에이전트만 실행할 수 있습니다. 동일한 `-store`로 두 번째 에이전트를 시작하면 해당 에이전트는 종료됩니다.

에이전트는 서버의 TLS 인증서를 검증하며, 인증서에는 `-spaaddr`에 전달한 호스트가 명시되어 있어야 합니다. `-insecure-platform-tls` 플래그는 이 검사를 끕니다. 테스트 용도로만 사용하세요.

## 서비스로 설치 (.deb 및 systemd) { #install-as-a-service-deb-and-systemd }

에이전트에는 서비스 관리자가 필요하지 않지만, 재부팅 후에도 계속 동작해야 하는 디바이스에서는 서비스 관리자로 감싸 실행할 수 있습니다. 아래 단계에서는 Linux에서 systemd 서비스로 설정합니다.

1. 바이너리를 `/usr/bin/scuridedgeagent`로 복사합니다.

    ```shell
    sudo install -m 0755 scuridedgeagent-linux-arm64 /usr/bin/scuridedgeagent
    ```

2. 사용자와 에이전트 데이터용 디렉터리를 만듭니다.

    ```shell
    sudo useradd --system --no-create-home --home /var/lib/scuridedgeagent --shell /usr/sbin/nologin scurid
    sudo mkdir -p /var/lib/scuridedgeagent /var/log/scuridedgeagent
    sudo chown -R scurid:scurid /var/lib/scuridedgeagent /var/log/scuridedgeagent
    sudo chmod -R 750 /var/lib/scuridedgeagent /var/log/scuridedgeagent
    ```

3. `/lib/systemd/system/scuridedgeagent.service`를 만듭니다. 서버 주소와 이름을 사용 환경에 맞게 바꾸세요. 절대 경로를 사용합니다.

    ```ini
    [Unit]
    Description=Scurid Edge Agent
    After=network.target

    [Service]
    ExecStart=/usr/bin/scuridedgeagent \
      -spaaddr scurid.example.com:443 \
      -name gateway01 \
      -store /var/lib/scuridedgeagent/store \
      -pkg /var/lib/scuridedgeagent/pkg/ \
      -log /var/log/scuridedgeagent \
      -syncrate 10s
    Restart=always
    RestartSec=5s
    User=scurid
    Group=scurid
    WorkingDirectory=/var/lib/scuridedgeagent/

    [Install]
    WantedBy=multi-user.target
    ```

4. 서비스를 활성화하고 시작합니다.

    ```shell
    sudo systemctl daemon-reload
    sudo systemctl enable scuridedgeagent
    sudo systemctl start scuridedgeagent
    ```

5. 실행 중인지 확인합니다.

    ```shell
    systemctl status scuridedgeagent
    ```

!!! note "초안"
    `.deb` 패키지로 설치하는 방법은 작성 중입니다.

## Docker에서 실행 { #run-in-docker }

다운로드한 Linux 바이너리로 빌드한 컨테이너에서 에이전트를 실행할 수 있습니다.

1. 바이너리와 다음 `Dockerfile`을 같은 디렉터리에 둡니다. 바이너리 이름은 다운로드한 파일에 맞게 변경하세요.

    ```dockerfile
    FROM debian:bookworm-slim

    RUN apt-get update && apt-get install -y --no-install-recommends ca-certificates && rm -rf /var/lib/apt/lists/*

    COPY scuridedgeagent-linux-amd64 /usr/local/bin/scuridedgeagent
    RUN chmod +x /usr/local/bin/scuridedgeagent

    ENTRYPOINT ["/usr/local/bin/scuridedgeagent"]
    ```

2. 이미지를 빌드합니다.

    ```shell
    docker build -t scuridedgeagent .
    ```

3. 컨테이너를 시작합니다. 컨테이너가 교체되어도 에이전트가 ID를 유지하도록 스토어, 패키지 및 로그 디렉터리를 볼륨에 둡니다.

    ```shell
    docker run -d --name scuridedgeagent --restart unless-stopped \
      -v scurid-agent:/runtime \
      scuridedgeagent \
      -spaaddr scurid.example.com:443 \
      -name gateway01 \
      -store /runtime/store \
      -pkg /runtime/pkg \
      -log /runtime/log
    ```

컨테이너마다 하나의 볼륨을 사용하세요. 두 에이전트가 하나의 스토어 디렉터리를 공유할 수 없습니다.

다른 컨테이너에서 에이전트의 로컬 API에 접근하려면 `-address 0.0.0.0`도 함께 전달하여 API가 컨테이너 내부의 모든 인터페이스에서 수신 대기하도록 합니다.

## 에이전트 실행 확인 { #verify-the-agent-is-running }

1. 에이전트의 출력 또는 로그 디렉터리의 파일을 확인합니다. 시작 시 에이전트는 빌드 정보와 함께, 실행에 사용 중인 값을 나열하는 `Runtime flags:`로 시작하는 줄을 기록합니다.
2. 스토어 디렉터리에 `config.yaml`이 생성되었는지 확인합니다. 에이전트는 처음 시작할 때 이 파일에 ID를 기록합니다.
3. Scurid App에서 에이전트를 승인합니다. 단계는 이 페이지 상단의 가이드에 있습니다.

승인 후 에이전트는 **승인됨** 목록으로 이동합니다. [디바이스 승인, 폐기 및 재검증](approve-devices.md)을 참조하세요.

에이전트가 나타나지 않으면 디바이스에서 `-spaaddr`의 주소에 접근할 수 있는지, 서버 인증서에 해당 호스트가 명시되어 있는지 확인하세요. 에이전트는 시작할 때마다 최대 10회까지 등록을 시도하며, 시도 사이에 `-syncrate` 간격만큼 대기합니다. 연결 문제를 해결한 후 에이전트를 다시 시작하세요. 에이전트는 동일한 ID로 다시 등록합니다.

## 에이전트 업그레이드 { #upgrade-the-agent }

App에서 새 에이전트 버전을 배포할 수 있습니다. [OTA 업데이트](../operations/ota-updates.md)를 참조하세요.

어떤 방식으로 업그레이드하든 동일한 `-store` 디렉터리를 유지하세요. 새 버전은 그곳에 저장된 ID로 시작하므로 에이전트는 승인된 상태를 유지합니다.

!!! note "초안"
    바이너리를 직접 교체하는 방법은 작성 중입니다.

## 참고 항목 { #see-also }

- [에이전트 플래그](../agent/flags.md)
- [ID 생성 및 등록](../zero-trusttotrustedIdentityforyourIoTDevice.md)
- [디바이스 자동 온보딩](../app/autonomousDeviceOnboarding.md)
- [에이전트의 런타임 플래그 보기](runtime-flags.md)
