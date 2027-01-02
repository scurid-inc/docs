---
hide:
  - navigation
  - toc
---

<div class="sg" markdown>

# 역할 { #roles }

사용자 지정 역할을 만들고 해당 사용자가 읽고, 쓰고, 업데이트하고, 삭제할 수 있는 항목을 설정합니다.

1. **역할 열기.** **설정** 메뉴에서 **역할**로 이동합니다.
2. **목록 열기.** **역할** 드롭다운을 클릭합니다.
3. **역할 이름 지정.** 목록 맨 아래의 **새 역할 추가** 필드에 이름을 입력합니다.
4. **추가.** 필드 옆에 있는 **+** 버튼을 클릭합니다.
5. **역할 선택.** **역할** 드롭다운에서 새 역할을 선택합니다.
6. **액세스 권한 설정.** **디바이스**, **데이터**, **로그** 및 **설정**에서 필요에 따라 **읽기**, **쓰기**, **업데이트** 또는 **삭제**를 선택합니다.

</div>
<script type="application/json" class="sg-data">
{"phone": false, "screens": [
  {"nav": "Roles", "title": "역할", "body": [
    {"t": "text", "text": "사용자 역할을 관리합니다.", "muted": true},
    {"t": "select", "label": "역할", "value": "ADMINISTRATOR"},
    {"t": "text", "text": "디바이스"},
    {"t": "check", "label": "읽기", "on": true},
    {"t": "check", "label": "쓰기", "on": true}]},
  {"nav": "Roles", "title": "역할", "body": [
    {"t": "text", "text": "사용자 역할을 관리합니다.", "muted": true},
    {"t": "select", "label": "역할", "value": "ADMINISTRATOR", "hl": true},
    {"t": "text", "text": "디바이스"},
    {"t": "check", "label": "읽기", "on": true},
    {"t": "check", "label": "쓰기", "on": true}]},
  {"nav": "Roles", "title": "역할", "body": [
    {"t": "text", "text": "역할", "muted": true},
    {"t": "rows", "chevron": false, "items": [
      {"label": "ADMINISTRATOR", "bold": true},
      {"label": "GUEST"},
      {"label": "STANDARD"}]},
    {"t": "field", "value": "MY CUSTOM ROLE", "placeholder": "새 역할 추가", "hl": true},
    {"t": "buttons", "items": [{"label": "+"}]}]},
  {"nav": "Roles", "title": "역할", "body": [
    {"t": "text", "text": "역할", "muted": true},
    {"t": "rows", "chevron": false, "items": [
      {"label": "ADMINISTRATOR", "bold": true},
      {"label": "GUEST"},
      {"label": "STANDARD"}]},
    {"t": "field", "value": "MY CUSTOM ROLE", "placeholder": "새 역할 추가"},
    {"t": "buttons", "items": [{"label": "+", "hl": true}]}]},
  {"nav": "Roles", "title": "역할", "body": [
    {"t": "text", "text": "역할", "muted": true},
    {"t": "rows", "chevron": false, "items": [
      {"label": "ADMINISTRATOR", "bold": true},
      {"label": "GUEST"},
      {"label": "MY CUSTOM ROLE", "hl": true},
      {"label": "STANDARD"}]},
    {"t": "field", "placeholder": "새 역할 추가"}]},
  {"nav": "Roles", "title": "역할", "body": [
    {"t": "select", "label": "역할", "value": "MY CUSTOM ROLE"},
    {"t": "text", "text": "디바이스"},
    {"t": "check", "label": "읽기", "on": true},
    {"t": "check", "label": "쓰기", "on": true, "hl": true},
    {"t": "check", "label": "업데이트", "on": false},
    {"t": "check", "label": "삭제", "on": false}]}
]}
</script>

## 기본 역할 { #default-roles }

1. Scurid App에 로그인합니다.
2. **설정** 메뉴에서 **역할**로 이동합니다.
3. 기본 역할과 해당 권한을 확인합니다.  
   ![기본 역할](../img/v26-1-3/ko/roles-default-dark.png#only-dark) ![기본 역할](../img/v26-1-3/ko/roles-default-light.png#only-light)

## 새 역할 만들기 { #creating-a-new-role }
단계는 이 페이지 상단의 가이드에 있습니다.

![새 역할 추가](../img/v26-1-3/ko/roles-dropdown-dark.png#only-dark) ![새 역할 추가](../img/v26-1-3/ko/roles-dropdown-light.png#only-light)

새 역할은 **디바이스**, **데이터**, **로그** 및 **설정**에 **읽기**가 선택된 상태로 시작합니다. 액세스 권한의 각 변경 사항은 변경하는 즉시 저장됩니다.

!!! info
    
    기본 역할은 삭제할 수 없습니다.

## 역할 삭제 { #deleting-a-role }
1. 드롭다운에서 삭제할 역할을 선택합니다.
2. **역할 삭제** 버튼을 클릭합니다.  
   ![역할 삭제](../img/v26-1-3/ko/roles-custom-dark.png#only-dark) ![역할 삭제](../img/v26-1-3/ko/roles-custom-light.png#only-light)
3. **확인**을 클릭합니다.
