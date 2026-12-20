# Scurid Appliance { #scurid-appliance }

!!! warning "베타"
    v26.1.3 베타 빌드에서 사용할 수 있습니다. 정식 출시 전에 세부 사항이 변경될 수 있습니다.

Scurid Appliance는 Edge Agent가 내장된 보안 강화 Linux 이미지입니다.

자체 운영 체제에 에이전트를 설치하는 대신, 별도 설정 없이 바로 Edge Agent를 실행하는 디바이스가 필요할 때 사용합니다. 어플라이언스는 다른 에이전트와 마찬가지로 Scurid Server에 연결됩니다. 처음 시작할 때 ID를 생성하고 [승인](../devices/approve-devices.md)을 기다립니다.

## 지원 하드웨어 { #supported-hardware }

| 하드웨어 | 참고 |
|---|---|
| LattePanda Delta 3 | x86-64 싱글 보드 컴퓨터 |
| Raspberry Pi Compute Module 5 | Compute Module 5 IO Board에 장착한 eMMC 모델. 최소 16 GB의 스토리지가 필요합니다. USB 또는 NVMe 부팅은 지원되지 않습니다 |

## 포함 항목 { #what-is-included }

**Edge Agent**

- Edge Agent는 시스템 서비스로 실행됩니다. 어플라이언스가 부팅될 때 시작되고, 중지되면 다시 시작됩니다.
- 에이전트의 ID, 키 및 다운로드한 파일은 별도의 데이터 파티션인 `/data/edgeagent/store`와 `/data/edgeagent/pkg`에 보관됩니다. 운영 체제를 업데이트하거나 롤백해도 그대로 유지됩니다.
- 에이전트 설정은 `/var/lib/scuridedgeagent/edgeagent.conf`에 있습니다. 각 설정은 [에이전트 플래그](../agent/flags.md)에 대응합니다. 예를 들어 `SPA_ADDR`은 `-spaaddr`에 대응합니다. 파일을 변경하면 에이전트가 다시 시작됩니다.

어플라이언스를 운영에 투입하기 전에 `SPA_ADDR`을 Scurid Server의 주소로 설정합니다.

```shell
SPA_ADDR="scurid.example.com:443"
```

**네트워크**

- 이더넷, Wi-Fi 및 셀룰러 모뎀 지원.
- 들어오는 모든 연결을 차단하는 방화벽. 어플라이언스는 나가는 연결만 열기 때문에, 인바운드 포트를 열지 않아도 Scurid App에서 [디바이스에 SSH 연결](../app/ssh.md)할 수 있습니다.

**보안**

| | LattePanda Delta 3 | Raspberry Pi Compute Module 5 |
|---|---|---|
| 서명된 부팅 | 부팅 이미지가 UEFI Secure Boot용으로 서명됩니다 | 부팅 이미지와 커널 이미지가 서명됩니다. 커널 이미지는 부팅할 때마다 검증됩니다 |
| 서명된 업데이트 | 각 업데이트의 부팅 이미지가 서명됩니다 | 업데이트 번들이 서명되며 설치 전에 검증됩니다 |
| 데이터 파티션 | 암호화되지 않음 | 암호화됨 (LUKS2, AES-XTS) |

!!! note
    베타에서는 데이터 파티션의 암호화 키가 하드웨어 보안 모듈이나 TPM에 보관되지 않습니다. Compute Module 5에서 펌웨어 서명을 강제하려면 디바이스에 추가 프로비저닝이 필요합니다.

**디바이스 모니터링**

- LattePanda Delta 3 이미지에는 [Autonomous Edge](../operations/device-monitoring.md)가 포함되어 있습니다.

## 업데이트 { #updates }

어플라이언스에는 운영 체제 사본이 슬롯 A와 슬롯 B 두 개 있습니다. 하나는 활성 슬롯이고 다른 하나는 예비 슬롯입니다.

1. 업데이트는 예비 슬롯에 기록됩니다. 실행 중인 시스템은 변경되지 않습니다.
2. 어플라이언스가 업데이트된 슬롯으로 다시 시작됩니다.
3. 업데이트된 슬롯이 정상적으로 시작되면 해당 슬롯이 활성 슬롯이 됩니다. Compute Module 5에서는 시작되지 않으면 어플라이언스가 이전 슬롯으로 되돌아갑니다.

업데이트는 데이터 파티션을 건드리지 않으므로 에이전트는 ID를 유지합니다.

| | LattePanda Delta 3 | Raspberry Pi Compute Module 5 |
|---|---|---|
| 업데이트 도구 | `systemd-sysupdate` | RAUC |
| 현재 버전 확인 | `cat /etc/os-release` | `cat /etc/os-release` |
| 슬롯 확인 | `bootctl status` | `rauc status` |

베타에서는 운영 체제 업데이트를 디바이스에서 수동으로 시작합니다.

## 어플라이언스 요청 { #request-an-appliance }

[scurid.com/request-appliance](https://www.scurid.com/request-appliance)에서 보유한 장비와 구성 환경을 알려 주세요. 적합한 어플라이언스 구성에 대해 회신해 드립니다.
