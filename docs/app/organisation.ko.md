---
hide:
  - navigation
  - toc
---

<div class="sg" markdown>

# 조직 { #organizations }

디바이스를 그룹화하고 각 에이전트가 보유할 수 있는 ID 수를 제한하는 조직을 만듭니다.

1. **조직 열기.** <span class="sg-d">**설정** 메뉴에서 **조직**을 클릭합니다.</span><span class="sg-p">**관리** 탭에서 **조직**을 탭합니다.</span>
2. **조직 추가.** <span class="sg-d">**조직 추가**를 클릭합니다.</span><span class="sg-p">**새 조직**을 탭합니다.</span>
3. **이름 입력.** <span class="sg-d">**조직 이름**</span><span class="sg-p">**이름**</span>에 이름을 입력합니다. 문자와 숫자만 사용합니다.
4. **에이전트별 제한.** <span class="sg-d">**에이전트당 최대 아이덴티티 수**</span><span class="sg-p">**에이전트당 최대 아이덴티티 수**</span>에 단일 에이전트에 대해 생성할 수 있는 최대 ID 수를 입력합니다.
5. **조직 제한.** **최대 아이덴티티 수**에 이 조직에서 생성할 수 있는 최대 ID 수를 입력합니다.
6. **생성.** <span class="sg-d">**조직 생성**을 클릭합니다.</span><span class="sg-p">**조직 생성**을 탭합니다.</span> 조직이 생성되며 기존 조직 목록에서 확인할 수 있습니다.

</div>
<script type="application/json" class="sg-data">
{"screens": [
  {"nav": "Organizations", "title": "조직", "status": "베타", "body": [
    {"t": "text", "text": "조직을 관리합니다.", "muted": true},
    {"t": "buttons", "items": [{"label": "조직 추가", "primary": true}]},
    {"t": "rows", "chevron": false, "items": [{"label": "TestSite", "value": "에이전트 2/100 · 최대/에이전트 10"}]}],
   "phone": {"title": "관리", "status": null, "body": [
    {"t": "text", "text": "사용자 및 권한", "muted": true},
    {"t": "rows", "items": [{"label": "사용자"}, {"label": "역할"}]},
    {"t": "text", "text": "워크스페이스", "muted": true},
    {"t": "rows", "items": [{"label": "조직", "hl": true}]}]}},
  {"nav": "Organizations", "title": "조직", "status": "베타", "body": [
    {"t": "text", "text": "조직을 관리합니다.", "muted": true},
    {"t": "buttons", "items": [{"label": "조직 추가", "primary": true, "hl": true}]},
    {"t": "rows", "chevron": false, "items": [{"label": "TestSite", "value": "에이전트 2/100 · 최대/에이전트 10"}]}],
   "phone": {"crumb": "관리", "status": null, "body": [
    {"t": "field", "placeholder": "조직 검색"},
    {"t": "rows", "items": [{"label": "TestSite"}]},
    {"t": "buttons", "items": [{"label": "새 조직", "primary": true, "hl": true}]}]}},
  {"nav": "Organizations", "title": "조직", "status": "베타", "body": [
    {"t": "text", "text": "조직을 관리합니다.", "muted": true},
    {"t": "buttons", "items": [{"label": "조직 추가", "primary": true}]}],
   "dialog": {"title": "새 조직 만들기", "body": [
    {"t": "field", "value": "AssemblyFloor", "placeholder": "조직 이름", "hl": true},
    {"t": "field", "placeholder": "에이전트당 최대 아이덴티티 수"},
    {"t": "field", "placeholder": "최대 아이덴티티 수"}],
    "actions": [{"label": "취소"}, {"label": "조직 생성", "primary": true}]},
   "phone": {"crumb": "관리   /   조직", "title": "새 조직", "status": null, "dialog": null, "body": [
    {"t": "field", "label": "이름", "value": "AssemblyFloor", "hl": true},
    {"t": "field", "label": "에이전트당 최대 아이덴티티 수"},
    {"t": "field", "label": "최대 아이덴티티 수"},
    {"t": "buttons", "items": [{"label": "조직 생성", "primary": true}]}]}},
  {"nav": "Organizations", "title": "조직", "status": "베타", "body": [
    {"t": "text", "text": "조직을 관리합니다.", "muted": true},
    {"t": "buttons", "items": [{"label": "조직 추가", "primary": true}]}],
   "dialog": {"title": "새 조직 만들기", "body": [
    {"t": "field", "value": "AssemblyFloor", "placeholder": "조직 이름"},
    {"t": "field", "value": "10", "placeholder": "에이전트당 최대 아이덴티티 수", "hl": true},
    {"t": "field", "placeholder": "최대 아이덴티티 수"}],
    "actions": [{"label": "취소"}, {"label": "조직 생성", "primary": true}]},
   "phone": {"crumb": "관리   /   조직", "title": "새 조직", "status": null, "dialog": null, "body": [
    {"t": "field", "label": "이름", "value": "AssemblyFloor"},
    {"t": "field", "label": "에이전트당 최대 아이덴티티 수", "value": "10", "hl": true},
    {"t": "field", "label": "최대 아이덴티티 수"},
    {"t": "buttons", "items": [{"label": "조직 생성", "primary": true}]}]}},
  {"nav": "Organizations", "title": "조직", "status": "베타", "body": [
    {"t": "text", "text": "조직을 관리합니다.", "muted": true},
    {"t": "buttons", "items": [{"label": "조직 추가", "primary": true}]}],
   "dialog": {"title": "새 조직 만들기", "body": [
    {"t": "field", "value": "AssemblyFloor", "placeholder": "조직 이름"},
    {"t": "field", "value": "10", "placeholder": "에이전트당 최대 아이덴티티 수"},
    {"t": "field", "value": "100", "placeholder": "최대 아이덴티티 수", "hl": true}],
    "actions": [{"label": "취소"}, {"label": "조직 생성", "primary": true}]},
   "phone": {"crumb": "관리   /   조직", "title": "새 조직", "status": null, "dialog": null, "body": [
    {"t": "field", "label": "이름", "value": "AssemblyFloor"},
    {"t": "field", "label": "에이전트당 최대 아이덴티티 수", "value": "10"},
    {"t": "field", "label": "최대 아이덴티티 수", "value": "100", "hl": true},
    {"t": "buttons", "items": [{"label": "조직 생성", "primary": true}]}]}},
  {"nav": "Organizations", "title": "조직", "status": "베타", "body": [
    {"t": "text", "text": "조직을 관리합니다.", "muted": true},
    {"t": "buttons", "items": [{"label": "조직 추가", "primary": true}]}],
   "dialog": {"title": "새 조직 만들기", "body": [
    {"t": "field", "value": "AssemblyFloor", "placeholder": "조직 이름"},
    {"t": "field", "value": "10", "placeholder": "에이전트당 최대 아이덴티티 수"},
    {"t": "field", "value": "100", "placeholder": "최대 아이덴티티 수"}],
    "actions": [{"label": "취소"}, {"label": "조직 생성", "primary": true, "hl": true}]},
   "phone": {"crumb": "관리   /   조직", "title": "새 조직", "status": null, "dialog": null, "body": [
    {"t": "field", "label": "이름", "value": "AssemblyFloor"},
    {"t": "field", "label": "에이전트당 최대 아이덴티티 수", "value": "10"},
    {"t": "field", "label": "최대 아이덴티티 수", "value": "100"},
    {"t": "buttons", "items": [{"label": "조직 생성", "primary": true, "hl": true}]}]}}
]}
</script>

### 사전 요구 사항 { #pre-requisites }
1. Scurid Server와 App을 성공적으로 설치하고 구성했는지 확인합니다.
2. 사용자 온보딩을 성공적으로 완료했는지 확인합니다.

## 조직 만들기 { #creating-an-organization }

단계는 이 페이지 상단의 가이드에 있습니다. 시작하기 전에 Scurid App을 열고 온보딩 과정에서 만든 패스프레이즈로 로그인합니다.

![온보딩 과정](../img/v23-0-2/login.png)

![온보딩 과정](../img/v26-1-3/ko/orgs-list-dark.png#only-dark) ![온보딩 과정](../img/v26-1-3/ko/orgs-list-light.png#only-light)

![조직](../img/v26-1-3/ko/org-add-dialog-dark.png#only-dark) ![조직](../img/v26-1-3/ko/org-add-dialog-light.png#only-light)

| 필드 | 허용되는 값 |
|---|---|
| **조직 이름** | 공백 없이 문자와 숫자만. |
| **에이전트당 최대 아이덴티티 수** | 0보다 큰 정수이며 **최대 아이덴티티 수**보다 크지 않은 값. |
| **최대 아이덴티티 수** | 0보다 큰 정수이며 **에이전트당 최대 아이덴티티 수**보다 작지 않은 값. |

## 조직에 디바이스 추가 { #add-device-to-organization }
1. 조직 목록에서 조직을 선택합니다. ![조직](../img/v26-1-3/ko/orgs-list-dark.png#only-dark) ![조직](../img/v26-1-3/ko/orgs-list-light.png#only-light)
2. `디바이스 추가`를 클릭합니다 ![조직](../img/v26-1-3/ko/org-devices-dark.png#only-dark) ![조직](../img/v26-1-3/ko/org-devices-light.png#only-light)
3. 검색 상자에서 추가할 디바이스를 검색합니다.
4. 디바이스를 선택하고 `선택 항목 추가`를 클릭합니다. ![조직](../img/v26-1-3/ko/org-add-device-dark.png#only-dark) ![조직](../img/v26-1-3/ko/org-add-device-light.png#only-light)
5. 이제 디바이스가 조직에 추가되었습니다. ![조직](../img/v26-1-3/ko/org-devices-dark.png#only-dark) ![조직](../img/v26-1-3/ko/org-devices-light.png#only-light)

## ID 할당 현황 확인 { #check-identities-allotment-status }
1. 조직 목록에서 조직을 선택합니다. ![조직](../img/v26-1-3/ko/orgs-list-dark.png#only-dark) ![조직](../img/v26-1-3/ko/orgs-list-light.png#only-light).
2. `아이덴티티 개요`를 클릭합니다 ![조직](../img/v26-1-3/ko/org-identities-dark.png#only-dark) ![조직](../img/v26-1-3/ko/org-identities-light.png#only-light)

## 에이전트별 최대 ID 수 제한 업데이트 { #update-maximum-identities-limit-for-each-agent }
1. 조직 목록에서 조직을 선택합니다. ![조직](../img/v26-1-3/ko/orgs-list-dark.png#only-dark) ![조직](../img/v26-1-3/ko/orgs-list-light.png#only-light).
2. `설정`을 클릭합니다 ![조직](../img/v26-1-3/ko/org-settings-dark.png#only-dark) ![조직](../img/v26-1-3/ko/org-settings-light.png#only-light)
3. 개수를 업데이트합니다.
4. 오른쪽 하단의 `저장` 버튼을 클릭합니다.
5. 이제 에이전트당 ID 수 제한이 업데이트되었습니다!

## 조직 삭제 { #delete-organization }
1. 조직 목록에서 조직을 선택합니다. ![조직](../img/v26-1-3/ko/orgs-list-dark.png#only-dark) ![조직](../img/v26-1-3/ko/orgs-list-light.png#only-light).
2. `설정`을 클릭합니다 ![조직](../img/v26-1-3/ko/org-settings-dark.png#only-dark) ![조직](../img/v26-1-3/ko/org-settings-light.png#only-light)
3. `조직 삭제` 버튼을 클릭합니다.
4. `삭제` 버튼을 클릭합니다.
5. 조직이 삭제되었습니다!
