# 릴리스 노트 { #release-notes }


## 2025년 8월 { #august-2025 }

## 일반 변경 사항 { #general-changes }
* 네트워크가 불안정하거나 지속성이 꺼진 상황에서 파일 업로드 및 다운로드 처리의 안정성을 개선했습니다.
* SSH 사용성을 개선했습니다.
* 다양한 버그 수정 및 안정성 개선.

### Scurid App { #scurid-app }
* SSH 글꼴 크기 구성 옵션을 추가했습니다.
* 업로드 순서에서 첫 번째 파일의 파일 경로가 누락되던 문제를 수정했습니다.

### Scurid Server { #scurid-server }
* 파일 업로드 및 다운로드 프로세스의 로깅을 개선했습니다.
* 서버 불안정을 유발하던 빈 파일 경로에 대한 검사를 추가했습니다.

### Scurid Edge Agent { #scurid-edge-agent }
* 지속성이 꺼진 상태의 불안정한 네트워크에서 발생하던 부분 다운로드 문제를 해결했습니다.
* 네트워크 재연결 후 업로드가 종료되던 문제를 수정했습니다.

## 2025년 7월 { #july-2025 }

## 일반 변경 사항 { #general-changes_1 }
* 서버와 에이전트 전반의 파일 업로드 및 다운로드 메커니즘을 개선했습니다.
* SSH 터널의 안정성과 인증을 개선했습니다.
* 다양한 버그 수정 및 안정성 개선.

### Scurid App { #scurid-app_1 }
* SSH 창을 시작하면 앱이 충돌하던 회귀 문제를 수정했습니다.
* 경로가 유효한데도 업데이트 버튼이 비활성화되던 문제를 수정했습니다.
* 에이전트 총 개수 표시를 바로잡았습니다.
* 역할 생성 후 역할이 표시되지 않던 문제를 수정했습니다.
* About 페이지에서 에이전트 세부 정보가 다시 표시되도록 복원했습니다.

### Scurid Server { #scurid-server_1 }
* 파일 업로드 프로세스를 개선했습니다.
* 서버-앱 로직에서 GetAgentConfig에 대한 의존성을 제거했습니다.

### Scurid Edge Agent { #scurid-edge-agent_1 }
* 파일 다운로드 시 잘못된 이름이 생성되던 회귀 문제를 수정했습니다.
* 다운로드 중 임시 파일 이름을 사용하도록 구현했습니다.
* agentDownloadPath와 userUploadPath가 청크별로 올바르게 처리되도록 했습니다.
* 사용자 이름/비밀번호 로그인으로 SSH 터널을 시작할 수 없던 문제를 수정했습니다.

새 릴리스는 이제 [Scurid Downloads](https://scurid.com/downloads) 페이지에 게시됩니다.

## 2025년 5월 { #may-2025 }

## 일반 변경 사항 { #general-changes_2 }
* 에이전트 전반의 파일 전송 안정성을 개선했습니다(다운로드 경로, 업로드 경로 및 중복 다운로드 수정).
* 에이전트 하트비트와 마지막 접속 시각을 확인할 수 있게 했습니다.
* 다양한 버그 수정 및 안정성 개선.

### Scurid App { #scurid-app_2 }
* 모든 에이전트의 마지막 접속 시각에 잘못된 데이터가 표시되던 문제를 수정했습니다.
* 업로드 실패를 유발하던 Windows DLL 충돌을 해결했습니다.
* 업로드 진행률 카운터 문제를 수정했습니다.
* Windows에서의 높은 메모리 사용량을 조사하고 수정했습니다.

### Scurid Server { #scurid-server_2 }
* GetAgentConfig 오류 처리를 개선했습니다.
* 파일 다운로드 로그에 에이전트 이름을 추가했습니다.
* 파일 경로에 허용되지 않는 값이 들어가지 않도록 유효성 검사를 추가했습니다.

### Scurid Edge Agent { #scurid-edge-agent_2 }
* 파일이 중복으로 다운로드되던 문제를 수정했습니다.
* agentDownloadPath와 userUploadPath가 청크별로 올바르게 처리되도록 했습니다.

새 릴리스는 이제 [Scurid Downloads](https://scurid.com/downloads) 페이지에 게시됩니다.

## 2025년 4월 { #april-2025 }

## 일반 변경 사항 { #general-changes_3 }
* 서버와 에이전트 전반에 파일 관리(업로드, 다운로드, 스테이징 및 지속성)를 도입했습니다.
* 에이전트로의 안전하고 추적 가능한 파일 업로드를 도입했습니다.
* 앱, 서버 및 엣지 에이전트 간 SSH 터널링 지원을 추가했습니다(알파).
* 레거시 `scurid_config` 파일을 제거하고 온보딩 프로세스를 재정의했습니다.
* 다양한 버그 수정 및 안정성 개선.

### Scurid App { #scurid-app_3 }
* 사용자가 SSH를 시작할 때 로그를 기록하도록 했습니다.
* 잘못된 업데이트 표시를 수정했습니다.
* 서버 및 포트 입력의 유효성 검사를 개선했습니다.
* 업로드 설정 중 필수 필드가 비어 있으면 API를 호출하지 않도록 했습니다.

### Scurid Server { #scurid-server_3 }
* 파일 스테이징 메커니즘 처리를 개선했습니다.
* 다운로드 중 오류가 발생하면 엣지에서 업데이트를 수신합니다.
* 입력 유효성 검사를 개선했습니다.
* Codemagic 빌드 문제를 처리했습니다.

### Scurid Edge Agent { #scurid-edge-agent_3 }
* 파일 관리를 위한 업로드 설정 플래그를 추가했습니다.
* 디렉터리 자동 생성으로 다운로드 메커니즘을 개선했습니다.
* 폴더 자동 생성이 비활성화된 경우의 오류를 올바르게 처리합니다.
* 에이전트 카드를 열 때 발생하던 table not found 오류를 수정했습니다.
* 인증을 위해 서버와 SSH 키를 안전하게 교환합니다.

새 릴리스는 이제 [Scurid Downloads](https://scurid.com/downloads) 페이지에 게시됩니다.

## 2024년 6월 { #june-2024 }

## 일반 변경 사항 { #general-changes_4 }
* 디바이스-사용자 매핑 API를 구현했습니다.
* 새로운 API를 통해 디바이스 데이터를 제공합니다.
* 다양한 버그 수정 및 안정성 개선.

### Scurid App { #scurid-app_4 }
* User Access 탭의 UI를 개선했습니다.
* 업그레이드 후 로그, About 페이지 및 DB 자격 증명 표시와 관련된 문제를 수정했습니다.
* 유효한 토큰 없이 API를 호출하지 않도록 했습니다.
* 여러 온보딩 오류와 권한 처리 문제를 수정했습니다.

### Scurid Server { #scurid-server_4 }
* 온보딩, 업그레이드 및 중복 초대 시 발생하던 충돌을 수정했습니다.
* 서버 충돌과 권한 실패에 대한 오류 처리를 해결했습니다.
* 역할 표시, 사용자 역할 업데이트 및 태그를 사용한 ID 검색 관련 버그를 수정했습니다.

### Scurid Edge Agent { #scurid-edge-agent_4 }
* 엣지에서 데이터베이스로 데이터를 업로드할 때 발생하던 문제를 수정했습니다.

새 릴리스는 이제 [Scurid Downloads](https://scurid.com/downloads) 페이지에 게시됩니다.

## 2024년 4월 { #april-2024 }

## 일반 변경 사항 { #general-changes_5 }
* 내부 이벤트 처리 작업을 시작했습니다.
* 역할 생성 및 할당을 지원하는 RBAC API를 도입했습니다.
* 다양한 버그 수정 및 안정성 개선.

### Scurid App { #scurid-app_5 }
* 역할 정보와 암호문 강제 적용으로 사용자 초대 흐름을 개선했습니다.
* 사용자를 디바이스에 매핑하도록 UI/UX를 업데이트했습니다.
* 소프트웨어 업데이트 위젯의 버전 처리를 개선했습니다.
* Stripe 계정 셀프 관리를 활성화했습니다.

### Scurid Server { #scurid-server_5 }
* 여러 온보딩 및 설치 패닉(GetRoles, UpsertRole, RegisterAPI)을 수정했습니다.
* gRPC GetRoles와 API 권한 검사를 추가했습니다.
* 서명 검증을 위한 TCP API를 개선했습니다.
* 추적성을 위해 이제 서버가 에이전트 이름을 config에 푸시합니다.

### Scurid Edge Agent { #scurid-edge-agent_5 }
* 디바이스 ID 처리 및 TLS 연결 관련 버그를 수정했습니다.
* 사용자 정의 에이전트 이름과 device_user 연결을 지원합니다.

## 2023년 10월 29일 { #october-29-2023 }

## 일반 변경 사항 { #general-changes_6 }
* Hawkbit, PTC ThingWorx와 같은 IoT 및 OT 플랫폼과 연동하여 ID 및 디바이스 온보딩을 자동화합니다.
* Edge Agent를 실행하는 IoT 디바이스에 Azure IoT 디바이스 인증서를 자동으로 전달합니다.
* 사용자 온보딩 프로세스를 개선했습니다.
* 새 사용자를 조직에 초대할 수 있습니다.
* 이메일 인증 및 비밀번호 재설정.
* 자체 호스팅 CockroachDB에 데이터를 수집하고 저장합니다.
* 버그 수정 및 성능 개선.
* Scurid SSI에 QBFT 합의 알고리즘을 채택했습니다.
* 성능 모니터링 *(베타)*
* 새 릴리스는 이제 [Scurid Downloads](https://scurid.com/downloads) 페이지에 게시됩니다.

### Scurid App { #scurid-app_6 }
* 이제 사용자가 에이전트를 구성하여 자체 호스팅 CockroachDB로 데이터를 보낼 수 있습니다.
* 에이전트 이름을 변경하고 보완할 수 있습니다.
* JSON 형식으로 데이터 구조를 정의하여 에이전트용 사용자 지정 데이터 구조를 만들 수 있습니다.
* 사용자 지정 DB 테이블을 생성하여 에이전트에 할당할 수 있습니다.
* 각 에이전트의 데이터 서명 및 검증에 대한 리포트가 기본 제공됩니다.
* 가입 시 무료 개발자 등급을 포함한 단순한 요금제를 이용할 수 있습니다.
* 간단한 사용자 관리를 통해 새 사용자를 조직에 초대할 수 있습니다.
* App에서 바로 최신 릴리스를 확인할 수 있는 릴리스 관리 위젯.

### Scurid Server { #scurid-server_6 }
* 성능 모니터링을 위한 Promethues 연동
* 모든 gRPC API 호출에 대한 속도 제한
* CockroachDB용 리전 및 연결 핸들러
* 새 사용자 초대를 지원하는 내장 이메일 서버

### Scurid Edge Agent { #scurid-edge-agent_6 }
* 새로운 데이터 스트리밍 API를 지원합니다.
* 데이터 수집 중 각 에이전트에 대한 데이터 서명 및 검증이 기본 제공됩니다.
* 서버에서 다운로드한 에이전트 구성을 추적하기 위한 새로운 config.ymal 파일이 디바이스에 생성됩니다.


## 2022년 12월 11일 { #december-11-2022 }

## 일반 변경 사항 { #general-changes_7 }
* MicroScurid-C 라이브러리 출시와 함께 마이크로컨트롤러, 특히 STM32를 지원합니다
* IoT/IIoT 데이터를 위한 로우코드 글로벌 스토리지를 제공하기 위해 CockroachDB와 연동합니다
* 마이크로컨트롤러와 Scurid Server 간에 프로토콜 버퍼로 통신합니다
* Scurid backend의 이름을 Scurid Server로 변경했습니다
* 각 Scurid Server 배포가 자체 서버 인증서를 생성하고 관리합니다

### Scurid App { #scurid-app_7 }
* 데이터 스토리지에 사용할 리전을 선택하고 생성합니다
* App에서 데이터베이스를 생성하는 흐름을 단순화했습니다
* 데이터 스토리지 리전을 정의하도록 사용자 온보딩 프로세스를 개선했습니다
* 에이전트를 데이터 스토리지 리전에 할당합니다

### Scurid Server { #scurid-server_7 }
* 마이크로컨트롤러와의 통신을 처리하는 TCP 서버를 추가했습니다
* 서브시스템 및 데이터 스트림 처리를 위한 여러 새로운 내부 API
* CockroachDB용 리전 및 연결 핸들러
* CockroachDB를 통한 데이터베이스 생성
* 데이터 스토리지를 위한 쿼리 및 배치 관리

### MicroScurid-C { #microscurid-c }
* 분산 ID(DID) 생성
* Scurid Server에 ID 등록
* Scurid Server와의 TLS 연결 설정


## 2022년 8월 15일 { #august-15-2022 }

## 일반 변경 사항 { #general-changes_8 }

### Scurid Platform App { #scurid-platform-app }
* 관리형 scurid backend를 위한 helm 패키지 관리 추가 #SPA-220
* backend에 platforminternal 서비스 추가 #SPA-188
* Scurid Platform App의 디자인 업데이트 #SPA-144
* 사용자가 ID에 태그를 추가하거나 제거할 수 있음 #SPA-99
* 새로운 Scurid Platform App 및 ID 로그 조회 기능

### Scurid Backend { #scurid-backend }
* 로깅 API #SPA-230
* 로깅 API에 인증 적용 #SPA-237
* 서명된 중요 ID 작업 로그 기본 제공 #SPA-230
* SPA-243 라이선스 검사 추가

### 개선 사항 { #enhancement }
* visit 버튼 제거 SPA-200
* ID 카드에서 DID를 Device Identity로 이름 변경 #SPA-222
* 앱의 텍스트를 선택할 수 있게 함 #SPA-203
* ID 자동 승인 설정 추가 #SPA-191
* ID의 사후 검증 프로세스에서 경로 구조 유지 #SPA-139
* 승인된 ID에 경로 저장 활성화 #SPA-118
* Scurid platform App의 gRPC dart 클라이언트 호출 업데이트 #SPA-103
* 새 사용자 온보딩 시 국가 검색 활성화
* 사이드 메뉴를 접을 수 있게 함 #SPA-216

### 버그 수정 { #bug-fixes }
* 대기 중인 ID에 에이전트 버전이 표시되지 않음 #SPA-239
* 에이전트와 관련된 ID 목록이 누락됨 #SPA-238
* 일부 ID에서 에이전트 ID가 누락됨 #SPA-236
* 대기 중인 ID에 컨텍스트가 표시되지 않음 #SPA-234
* 승인 후 카드가 닫히지 않음 #SPA-233
* Bad state : No Element 오류 #SPA-231
* 새로 설치 시 서브시스템을 찾지 못해 실패함 #SPA-214
* 하나의 태그를 ID에 여러 번 할당할 수 있음 #SPA-180
* staged 폴더가 비어 있으면 Scurid backend가 충돌함 #SPA-179
* 일관되지 않은 오류 팝업 #SPA-130
* 경로 표시의 불일치 #SPA-129



## 2022년 6월 13일 { #june-13-2022 }

## 일반 변경 사항 { #general-changes_9 }

### Scurid Platform App { #scurid-platform-app_1 }
* Scurid Edge Agent 및 디바이스 ID에 그리드와 테이블 구조를 적용하여 UX 개선
* 각 에이전트의 ID 개수 요약 추가 #SPA-206
* 이제 사용자가 별칭으로 에이전트 ID를 참조할 수 있음 #SPA-202

### Scurid Backend { #scurid-backend_1 }
* 사용자가 정의하지 않은 경우 에이전트에 쉽게 식별할 수 있는 이름 부여 #SPA-209


## 버그 수정 { #bug-fixes_1 }

### Scurid Platform App { #scurid-platform-app_2 }
* 잘못된 Scurid App 바이너리 이름 #SPA-212
* 비어 있는 디바이스 컨텍스트 수정 SPA-210
* 창 크기 조정 시 Scurid Edge Agent 이름이 잘리는 문제 수정 #SPA-201

### Scurid Backend { #scurid-backend_2 }
* 새로 설치 시 Settings 서브시스템을 찾지 못하는 문제 수정 #SPA-214
* 재검증 프로세스 후 에이전트 ID의 타임스탬프가 누락되는 문제 수정 SPA-204
