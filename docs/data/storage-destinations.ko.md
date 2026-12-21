# 디바이스 데이터 대상 선택 { #choose-where-device-data-goes }

각 에이전트는 SQL 데이터베이스, NoSQL 데이터베이스 또는 MQTT 구독자 중 하나의 대상으로 데이터를 전송합니다. 대상은 Scurid App에서 에이전트별로 설정합니다.

## 대상 한눈에 보기 { #destinations-at-a-glance }

| 대상 | 데이터베이스 | 데이터가 전달되는 곳 | 사용 시기 |
|---|---|---|---|
| **SQL** | CockroachDB | 데이터베이스의 테이블. 레코드당 한 행입니다. | SQL로 디바이스 데이터를 쿼리하는 경우. |
| **NoSQL** | MongoDB | MongoDB 데이터베이스. 하나 이상의 스토리지 이름 아래에 저장됩니다. | 여러 구조의 문서를 저장하는 경우. |
| **NoSQL** | InfluxDB | 버킷. 태그가 지정된 시계열 포인트로 저장됩니다. | 시간에 따른 측정값을 저장하는 경우. |
| **MQTT** | 없음 | 자체 시스템. Scurid Server에서 MQTT를 통해 전달됩니다. | 다른 시스템이 데이터를 도착하는 대로 소비하는 경우. [MQTT로 디바이스 데이터 수신](mqtt/index.md)을 참조하세요. |

에이전트에는 정확히 하나의 대상이 있습니다. MQTT로 설정된 에이전트는 데이터베이스에 함께 기록하지 않으며, 대상 유형은 저장한 후에 변경할 수 없습니다.

## 서버에서 스토리지 구성 { #configure-storage-on-the-server }

데이터베이스 대상을 사용하려면 먼저 해당 데이터베이스에 대한 연결이 필요합니다. MQTT에는 스토리지 구성이 필요하지 않습니다.

1. **Settings > Storage**를 엽니다.
2. 사용할 데이터베이스의 카드에서 **Self-hosted** 또는 **Cloud-hosted**를 클릭합니다.
3. 아래 설명에 따라 연결 정보를 입력합니다.

## CockroachDB { #cockroachdb }

**CockroachDB** 카드에서 **Self-hosted**를 클릭하고 다음을 입력합니다.

| 필드 | 설명 |
|---|---|
| **Database Name** | 디바이스 데이터를 저장할 데이터베이스. |
| **Database Url** | 데이터베이스의 주소. |
| **Username** | 데이터베이스 사용자. |
| **Password** | 해당 사용자의 비밀번호. |
| **Alias/Name** | App에서 이 연결에 사용할 이름. |

**Save**를 클릭합니다.

## MongoDB { #mongodb }

**MongoDB** 카드에서 **Self-hosted**를 클릭하고 다음을 입력합니다.

| 필드 | 설명 |
|---|---|
| **Database Name** | 디바이스 데이터를 저장할 데이터베이스. |
| **Database Url** | 데이터베이스의 주소. |
| **Username** | 데이터베이스 사용자. |
| **Password** | 해당 사용자의 비밀번호. |
| **Alias/Name** | App에서 이 연결에 사용할 이름. |
| **Max Pool Size** | 서버가 여는 최대 연결 수. |
| **ConnectTimeout (ms)** | 서버가 연결을 기다리는 시간(밀리초). |
| **Auth Source** | 사용자가 들어 있는 데이터베이스. 예: `admin`. |

**Save**를 클릭합니다.

## InfluxDB { #influxdb }

InfluxDB 연결은 이름이 지정된 구성입니다. 에이전트에는 하나의 구성이 할당됩니다.

**InfluxDB** 카드에서 **Self-hosted**를 클릭하고 **Create new configuration**을 선택한 후 다음을 입력합니다.

| 필드 | 설명 |
|---|---|
| **Database URL** | InfluxDB 서버의 주소. |
| **Server Token** | InfluxDB API 토큰. |
| **Config Name** | 이 구성의 이름. 이름은 고유해야 합니다. |
| **Bucket Name** | 기록할 버킷. |
| **Organization** | InfluxDB 조직. |
| **Retention Period Hours** | InfluxDB가 데이터를 보관하는 기간(시간). |

**Add configuration**을 클릭합니다.

## 클라우드 호스팅 데이터베이스 { #cloud-hosted-databases }

!!! note "초안"
    이 섹션은 작성 중입니다.

## 에이전트의 대상 설정 { #set-the-destination-for-an-agent }

1. 에이전트의 데이터에 대한 [데이터 구조를 정의](schemas.md)합니다. InfluxDB는 데이터 구조를 사용하지 않습니다.
2. **Devices > Agents**를 열고 에이전트를 선택합니다.
3. **Data Storage** 탭을 엽니다.
4. **Data Destination**에서 **SQL**, **NoSQL** 또는 **MQTT**를 선택합니다.
5. 선택한 항목에 맞는 필드를 입력합니다.

    | 대상 | 필드 |
    |---|---|
    | **SQL** | **Database Name**: CockroachDB. **Hosted Location**: **Cloud** 또는 **On Premise**. **Data Schema Template**: 구조 하나. **Data Storage Name**: 테이블 이름. |
    | **NoSQL**, MongoDB | **Database Name**: MongoDB. **Data Schema Template**: 하나 이상의 구조. **Data Storage Name**: 쉼표로 구분된 하나 이상의 이름. |
    | **NoSQL**, InfluxDB | **Database Name**: InfluxDB. **Configuration Name**: 기록할 InfluxDB 구성. |
    | **MQTT** | **Data Schema Template**: 구조 하나와 해당 **Version**. **Sign records**: 기본적으로 켜져 있습니다. |

6. **Update**를 클릭합니다.

**Data Storage Name**에는 문자, 숫자, `_`를 사용할 수 있습니다.

데이터베이스 대상의 경우 **Update**를 클릭한 후에는 설정을 변경할 수 없습니다. MQTT의 경우 나중에 다른 구조나 버전을 선택하고 **Sign records**를 켜거나 끌 수 있습니다. 에이전트는 재시작 없이 변경 사항을 적용합니다.

에이전트를 MQTT로 설정한 후에는 데이터를 수신할 [구독자를 추가](mqtt/add-subscriber.md)합니다.

## 서명된 레코드와 서명되지 않은 레코드 { #signed-and-unsigned-records }

**MQTT.** **Sign records**가 켜져 있으면 에이전트는 모든 레코드를 자신의 DID 키로 서명하며, 구독자는 [서명을 검증](mqtt/verify-signatures.md)할 수 있습니다. 서버는 해당 에이전트의 서명되지 않은 레코드를 거부합니다. 서명 없이 레코드를 전달하려면 스위치를 끕니다. 이 경우에도 레코드에는 페이로드의 다이제스트, 시퀀스 번호, 캡처 시간이 담기지만, 어느 디바이스가 보냈는지는 증명하지 못합니다.

**데이터베이스.** 에이전트는 모든 행에 서명합니다. 서버는 행을 저장할 때 서명을 검사합니다. 단, InfluxDB에 저장하는 행은 검사하지 않습니다. 서명이 검증되지 않는 행은 저장되고, 잘못된 항목으로 집계되며, 앱 로그에 보고됩니다(에이전트당 하루 최대 한 번). [저장된 디바이스 데이터 보기](view-device-data.md)를 참조하세요. 이러한 행을 거부하려면 서버를 `-data-reject-invalid-signatures`로 시작하세요. [서버 플래그](../server/flags.md)를 참조하세요.
