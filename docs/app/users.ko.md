---
hide:
  - navigation
  - toc
---

<div class="sg" markdown>

# 팀 구성원 및 디바이스 사용자 { #team-members-and-device-users }

Scurid App에서 함께 작업할 팀 구성원을 초대합니다.

1. **사용자 열기.** <span class="sg-d">**설정** 메뉴에서 **사용자**를 클릭합니다.</span><span class="sg-p">**관리** 탭에서 **사용자**를 탭합니다.</span>
2. **팀 구성원 열기.** <span class="sg-d">**팀 구성원** 탭을 클릭합니다.</span><span class="sg-p">**팀 멤버** 탭을 탭합니다.</span>
3. **팀 구성원 추가.** <span class="sg-d">**팀 구성원 추가**를 클릭합니다.</span><span class="sg-p">**팀 멤버 추가**를 탭합니다.</span>
4. **세부 정보 입력.** **역할**을 선택하고 사용자의 이메일과 이름을 입력합니다.
5. **초대 보내기.** <span class="sg-d">**초대**를 클릭합니다.</span><span class="sg-p">**초대 전송**을 탭합니다.</span> 사용자는 24시간 동안 유효한 초대 코드가 담긴 이메일을 받습니다.

</div>
<script type="application/json" class="sg-data">
{"screens": [
  {"nav": "Users", "title": "사용자", "body": [{"t": "text", "text": "사용자를 관리합니다.", "muted": true}, {"t": "tabs", "items": ["디바이스 사용자", "팀 구성원"], "on": 0}, {"t": "field", "placeholder": "이름 또는 이메일로 검색"}, {"t": "buttons", "items": [{"label": "사용자 추가", "primary": true}]}], "phone": {"title": "관리", "body": [{"t": "text", "text": "사용자 및 권한", "muted": true}, {"t": "rows", "items": [{"label": "사용자", "hl": true}, {"label": "역할"}]}, {"t": "text", "text": "워크스페이스", "muted": true}, {"t": "rows", "items": [{"label": "조직"}]}]}},
  {"nav": "Users", "title": "사용자", "body": [{"t": "text", "text": "사용자를 관리합니다.", "muted": true}, {"t": "tabs", "items": ["디바이스 사용자", "팀 구성원"], "on": 0, "hl": 1}, {"t": "field", "placeholder": "이름 또는 이메일로 검색"}, {"t": "buttons", "items": [{"label": "사용자 추가", "primary": true}]}], "phone": {"crumb": "관리", "body": [{"t": "tabs", "items": ["디바이스 사용자", "팀 멤버"], "on": 0, "hl": 1}, {"t": "field", "placeholder": "이름 또는 이메일 검색"}, {"t": "buttons", "items": [{"label": "사용자 추가", "primary": true}]}]}},
  {"nav": "Users", "title": "사용자", "body": [{"t": "text", "text": "사용자를 관리합니다.", "muted": true}, {"t": "tabs", "items": ["디바이스 사용자", "팀 구성원"], "on": 1}, {"t": "field", "placeholder": "이름 또는 이메일로 검색"}, {"t": "buttons", "items": [{"label": "팀 구성원 추가", "primary": true, "hl": true}]}], "phone": {"crumb": "관리", "body": [{"t": "tabs", "items": ["디바이스 사용자", "팀 멤버"], "on": 1}, {"t": "field", "placeholder": "이름 또는 이메일 검색"}, {"t": "buttons", "items": [{"label": "팀 멤버 추가", "primary": true, "hl": true}]}]}},
  {"nav": "Users", "title": "사용자", "body": [{"t": "text", "text": "사용자를 관리합니다.", "muted": true}, {"t": "tabs", "items": ["디바이스 사용자", "팀 구성원"], "on": 1}, {"t": "field", "placeholder": "이름 또는 이메일로 검색"}, {"t": "buttons", "items": [{"label": "팀 구성원 추가", "primary": true}]}], "dialog": {"title": "팀 구성원 초대", "body": [{"t": "select", "label": "역할", "value": "GUEST"}, {"t": "field", "placeholder": "이메일", "value": "colleague@example.com", "hl": true}, {"t": "field", "placeholder": "이름"}, {"t": "field", "placeholder": "성"}], "actions": [{"label": "취소"}, {"label": "초대", "primary": true}]}, "phone": {"crumb": "사용자", "title": "팀 멤버 초대", "dialog": null, "body": [{"t": "field", "placeholder": "이메일", "value": "colleague@example.com", "hl": true}, {"t": "field", "placeholder": "이름"}, {"t": "field", "placeholder": "성"}, {"t": "rows", "items": [{"label": "역할", "value": "GUEST"}]}, {"t": "buttons", "items": [{"label": "초대 전송", "primary": true}]}]}},
  {"nav": "Users", "title": "사용자", "body": [{"t": "text", "text": "사용자를 관리합니다.", "muted": true}, {"t": "tabs", "items": ["디바이스 사용자", "팀 구성원"], "on": 1}, {"t": "field", "placeholder": "이름 또는 이메일로 검색"}, {"t": "buttons", "items": [{"label": "팀 구성원 추가", "primary": true}]}], "dialog": {"title": "팀 구성원 초대", "body": [{"t": "select", "label": "역할", "value": "GUEST"}, {"t": "field", "placeholder": "이메일", "value": "colleague@example.com"}, {"t": "field", "placeholder": "이름"}, {"t": "field", "placeholder": "성"}], "actions": [{"label": "취소"}, {"label": "초대", "primary": true, "hl": true}]}, "phone": {"crumb": "사용자", "title": "팀 멤버 초대", "dialog": null, "body": [{"t": "field", "placeholder": "이메일", "value": "colleague@example.com"}, {"t": "field", "placeholder": "이름"}, {"t": "field", "placeholder": "성"}, {"t": "rows", "items": [{"label": "역할", "value": "GUEST"}]}, {"t": "buttons", "items": [{"label": "초대 전송", "primary": true, "hl": true}]}]}}
]}
</script>

Scurid Server와 App을 사용하여 조직의 사용자를 만들고 함께 작업하도록 초대할 수 있습니다.

### 사전 요구 사항 { #pre-requisites }
Scurid Server와 App을 성공적으로 설치하고 구성했는지 확인합니다.

## 사용자 만들기 및 초대 { #creating-and-inviting-a-user }

단계는 이 페이지 상단의 가이드에 있습니다. 시작하기 전에 Scurid App을 열고 온보딩 과정에서 만든 패스프레이즈로 로그인합니다.

![온보딩 과정](../img/v23-0-2/login.png)

![온보딩 과정](../img/v26-1-3/ko/users-team-dark.png#only-dark) ![온보딩 과정](../img/v26-1-3/ko/users-team-light.png#only-light)

![온보딩 과정](../img/v26-1-3/ko/user-invite-team-dark.png#only-dark) ![온보딩 과정](../img/v26-1-3/ko/user-invite-team-light.png#only-light)

사용자가 24시간 이내에 초대를 완료하지 않으면 초대 양식을 작성하여 초대를 다시 보냅니다.

## 초대 수락 { #accepting-an-invite }
1. [다운로드](https://scurid.com/downloads)에서 App을 다운로드합니다.
2. App을 실행하고 `로그인`으로 전환합니다.
3. 다음을 클릭합니다 ![초대 수락](../img/v23-0-2/scurid-launch.png)
4. 초대받은 서버와 포트를 입력하고 `다음`을 클릭합니다. ![초대 수락](../img/v23-0-2/existing-server-info.png)
5. 이메일로 받은 초대 코드를 포함하여 양식을 작성하고 `다음`을 클릭합니다. ![초대 수락](../img/v23-0-2/accept-user-invite-form.png)
6. 완료되면 App이 다시 로드되어 로그인 페이지가 표시됩니다. `로그인`을 클릭하고 방금 만든 이메일과 비밀번호로 로그인합니다. ![초대 수락](../img/v23-0-2/invited-user-login.png)

<div class="sg" markdown>

## 디바이스 사용자 추가 { #add-a-device-user }

얼굴 생체 인식으로 디바이스 사용자를 등록합니다. 사용자는 Trust Stamp에서 등록을 완료하며, 이를 통해 사용자의 인증 방식이 설정됩니다.

1. **디바이스 사용자 열기.** <span class="sg-d">**설정** 메뉴에서 **사용자**를 클릭하고 **디바이스 사용자** 탭에 그대로 있습니다.</span><span class="sg-p">**관리** 탭에서 **사용자**를 탭합니다.</span>
2. **사용자 추가.** **사용자 추가**를 <span class="sg-d">클릭</span><span class="sg-p">탭</span>합니다.
3. **얼굴 생체 인식 선택.** <span class="sg-d">**얼굴 생체 인증 사용**을 선택합니다.</span><span class="sg-p">**얼굴 생체 인식 등록**을 탭합니다.</span>
4. **세부 정보 입력.** 사용자의 이메일, 이름, 성 및 조직 이름을 입력합니다. <span class="sg-d">**등록**을 클릭합니다.</span><span class="sg-p">**등록 링크 전송**을 탭합니다.</span>
5. **초대 전송됨.** App에서 초대가 전송되었음을 확인합니다. 사용자는 24시간 동안 유효한 링크가 담긴 이메일을 받습니다.
6. **Trust Stamp 등록.** 사용자는 링크를 열고 브라우저에서 Trust Stamp 등록을 완료합니다. 그런 다음 사용자가 디바이스 사용자 목록에 나타납니다.

</div>
<script type="application/json" class="sg-data">
{"screens": [
  {"nav": "Users", "title": "사용자", "body": [{"t": "text", "text": "사용자를 관리합니다.", "muted": true}, {"t": "tabs", "items": ["디바이스 사용자", "팀 구성원"], "on": 0}, {"t": "field", "placeholder": "이름 또는 이메일로 검색"}, {"t": "buttons", "items": [{"label": "사용자 추가", "primary": true}]}], "phone": {"title": "관리", "body": [{"t": "text", "text": "사용자 및 권한", "muted": true}, {"t": "rows", "items": [{"label": "사용자", "hl": true}, {"label": "역할"}]}, {"t": "text", "text": "워크스페이스", "muted": true}, {"t": "rows", "items": [{"label": "조직"}]}]}},
  {"nav": "Users", "title": "사용자", "body": [{"t": "text", "text": "사용자를 관리합니다.", "muted": true}, {"t": "tabs", "items": ["디바이스 사용자", "팀 구성원"], "on": 0}, {"t": "field", "placeholder": "이름 또는 이메일로 검색"}, {"t": "buttons", "items": [{"label": "사용자 추가", "primary": true, "hl": true}]}], "phone": {"crumb": "관리", "body": [{"t": "tabs", "items": ["디바이스 사용자", "팀 멤버"], "on": 0}, {"t": "field", "placeholder": "이름 또는 이메일 검색"}, {"t": "buttons", "items": [{"label": "사용자 추가", "primary": true, "hl": true}]}]}},
  {"nav": "Users", "title": "사용자", "body": [{"t": "text", "text": "사용자를 관리합니다.", "muted": true}, {"t": "tabs", "items": ["디바이스 사용자", "팀 구성원"], "on": 0}, {"t": "field", "placeholder": "이름 또는 이메일로 검색"}, {"t": "buttons", "items": [{"label": "사용자 추가", "primary": true}]}], "dialog": {"title": "새 디바이스 사용자 추가", "body": [{"t": "rows", "items": [{"label": "얼굴 생체 인증 사용", "hl": true}, {"label": "사용자 이름과 비밀번호 사용"}]}]}, "phone": {"crumb": "관리", "dialog": null, "body": [{"t": "tabs", "items": ["디바이스 사용자", "팀 멤버"], "on": 0}, {"t": "rows", "items": [{"label": "얼굴 생체 인식 등록", "hl": true}, {"label": "사용자 이름 및 비밀번호"}]}]}},
  {"nav": "Users", "title": "사용자", "body": [{"t": "text", "text": "사용자를 관리합니다.", "muted": true}, {"t": "tabs", "items": ["디바이스 사용자", "팀 구성원"], "on": 0}, {"t": "field", "placeholder": "이름 또는 이메일로 검색"}, {"t": "buttons", "items": [{"label": "사용자 추가", "primary": true}]}], "dialog": {"title": "새 디바이스 사용자 초대", "body": [{"t": "field", "value": "operator@example.com", "placeholder": "이메일"}, {"t": "field", "value": "Sam", "placeholder": "이름"}, {"t": "field", "value": "Lee", "placeholder": "성"}, {"t": "field", "value": "Assembly floor", "placeholder": "조직 이름"}], "actions": [{"label": "취소"}, {"label": "등록", "primary": true, "hl": true}]}, "phone": {"crumb": "사용자", "title": "얼굴 생체 인식 등록", "dialog": null, "body": [{"t": "field", "value": "operator@example.com", "placeholder": "이메일"}, {"t": "field", "value": "Sam", "placeholder": "이름"}, {"t": "field", "value": "Lee", "placeholder": "성"}, {"t": "field", "value": "Assembly floor", "placeholder": "조직 이름"}, {"t": "buttons", "items": [{"label": "등록 링크 전송", "primary": true, "hl": true}]}]}},
  {"nav": "Users", "title": "사용자", "body": [{"t": "text", "text": "사용자를 관리합니다.", "muted": true}, {"t": "tabs", "items": ["디바이스 사용자", "팀 구성원"], "on": 0}, {"t": "field", "placeholder": "이름 또는 이메일로 검색"}, {"t": "buttons", "items": [{"label": "사용자 추가", "primary": true}]}], "dialog": {"title": "초대를 보냈습니다", "body": [{"t": "text", "text": "operator@example.com을(를) 초대했습니다. 이메일 알림이 발송됩니다.", "hl": true}]}, "phone": {"crumb": "사용자", "title": "얼굴 생체 인식 등록", "dialog": null, "body": [{"t": "text", "text": "등록 링크가 전송되었습니다", "hl": true}]}},
  {"nav": "Users", "title": "사용자", "body": [{"t": "tabs", "items": ["디바이스 사용자", "팀 구성원"], "on": 0}, {"t": "text", "text": "활성 1", "muted": true}, {"t": "rows", "chevron": false, "items": [{"label": "Sam Lee", "value": "operator@example.com", "hl": true}]}], "phone": {"crumb": "관리", "body": [{"t": "tabs", "items": ["디바이스 사용자", "팀 멤버"], "on": 0}, {"t": "rows", "items": [{"label": "Sam Lee", "value": "operator@example.com", "hl": true}]}]}}
]}
</script>

### 생체 인식으로 디바이스 사용자 추가 { #add-a-device-user-with-biometrics }

App에서의 단계는 위의 가이드에 있습니다. 시작하기 전에 Scurid App을 열고 온보딩 과정에서 만든 패스프레이즈로 로그인합니다.

동영상: Scurid Appliance를 사용한 생체 인증의 전체 데모.

<div class="scurid-embed">
<iframe src="https://www.youtube-nocookie.com/embed/CWp6hvJYSiU" title="End to end demo of Biometrics Authentication with Scurid Appliance" loading="lazy" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

![디바이스 사용자 등록](../img/v23-0-2/login.png)

![디바이스 사용자 등록](../img/v26-1-3/ko/users-device-dark.png#only-dark) ![디바이스 사용자 등록](../img/v26-1-3/ko/users-device-light.png#only-light)

![디바이스 사용자 등록](../img/v26-1-3/ko/user-add-options-dark.png#only-dark) ![디바이스 사용자 등록](../img/v26-1-3/ko/user-add-options-light.png#only-light)

![디바이스 사용자 등록](../img/v26-1-3/ko/user-add-biometric-dark.png#only-dark) ![디바이스 사용자 등록](../img/v26-1-3/ko/user-add-biometric-light.png#only-light)

그런 다음 사용자가 Trust Stamp 등록을 완료합니다:

1. 입력한 이메일로 초대가 전송됩니다. ![디바이스 사용자 등록](../img/v26-1-2/devuserfifteen.png).
2. 이메일에 포함된 링크로 이동하여 `계속`을 클릭합니다. ![디바이스 사용자 등록](../img/v26-1-2/devusersixteen.png).
3. `Accept`를 클릭하여 이용 약관에 동의합니다. ![디바이스 사용자 등록](../img/v26-1-2/devuserseventeen.png).
4. 웹 카메라 액세스를 허용합니다. ![디바이스 사용자 등록](../img/v26-1-2/devusereighteen.png).
5. 포털이 사용자의 얼굴 생체 정보를 캡처하도록 허용합니다. ![디바이스 사용자 등록](../img/v26-1-2/devusertwenty.png).
6. 확인 메시지가 표시됩니다. ![디바이스 사용자 등록](../img/v26-1-2/devusertwentyone.png).
7. 이제 사용자가 디바이스 사용자 목록에 나타납니다.

### 사용자 이름과 비밀번호로 디바이스 사용자 추가 { #add-a-device-user-with-username-and-password }
1. Scurid App을 열고 온보딩 과정에서 만든 패스프레이즈로 로그인합니다. ![온보딩 과정](../img/v23-0-2/login.png)
2. `설정`, `사용자`를 차례로 클릭하고 **디바이스 사용자** 탭에 그대로 있습니다. ![온보딩 과정](../img/v26-1-3/ko/users-device-dark.png#only-dark) ![온보딩 과정](../img/v26-1-3/ko/users-device-light.png#only-light)
3. `사용자 추가` 버튼을 클릭하면 팝업 상자가 나타납니다.
4. `사용자 이름과 비밀번호 사용`을 선택합니다. ![디바이스 사용자 등록](../img/v26-1-3/ko/user-add-options-dark.png#only-dark) ![디바이스 사용자 등록](../img/v26-1-3/ko/user-add-options-light.png#only-light)
5. 사용자의 이메일, 이름, 성, 사용자 이름 및 비밀번호를 입력하고 `등록`을 클릭합니다 ![디바이스 사용자 등록](../img/v26-1-3/ko/user-add-credentials-dark.png#only-dark) ![디바이스 사용자 등록](../img/v26-1-3/ko/user-add-credentials-light.png#only-light)
6. 확인 메시지가 나타나고 사용자가 등록됩니다. ![디바이스 사용자 등록](../img/v26-1-2/devuserfour.png)
7. 새로 추가된 사용자를 목록에서 확인할 수 있습니다. ![디바이스 사용자 등록](../img/v26-1-2/devuserfive.png)

## 디바이스 사용자의 비밀번호 재설정 { #reset-password-of-a-device-user }
### 사용자 이름과 비밀번호를 사용하는 디바이스 사용자의 비밀번호 재설정 { #reset-password-of-a-device-user-with-username-and-password }
1. Scurid App을 열고 온보딩 과정에서 만든 패스프레이즈로 로그인합니다. ![디바이스 사용자 비밀번호 재설정](../img/v23-0-2/login.png)
2. `사용자`를 클릭합니다. ![디바이스 사용자 비밀번호 재설정](../img/v26-1-3/ko/users-device-dark.png#only-dark) ![디바이스 사용자 비밀번호 재설정](../img/v26-1-3/ko/users-device-light.png#only-light)
3. 등록된 사용자 목록에서 사용자를 선택합니다.
4. 비밀번호 재설정을 클릭합니다. ![디바이스 사용자 비밀번호 재설정](../img/v26-1-2/devusersix.png)
5. 코드 보내기를 클릭합니다. ![디바이스 사용자 비밀번호 재설정](../img/v26-1-2/devuserseven.png)
6. 사용자의 등록된 이메일로 코드가 전송됩니다.
7. 비밀번호 재설정 양식에 새 비밀번호와 받은 코드를 입력하고 `비밀번호 업데이트` 버튼을 클릭합니다. ![디바이스 사용자 비밀번호 재설정](../img/v26-1-2/devusernine.png)
8. 이제 비밀번호가 재설정되었습니다!

## 디바이스 사용자 삭제 { #delete-a-device-user }
1. Scurid App을 열고 온보딩 과정에서 만든 패스프레이즈로 로그인합니다. ![디바이스 사용자 삭제](../img/v23-0-2/login.png)
2. `사용자`를 클릭합니다. ![디바이스 사용자 삭제](../img/v26-1-3/ko/users-device-dark.png#only-dark) ![디바이스 사용자 삭제](../img/v26-1-3/ko/users-device-light.png#only-light)
3. 등록된 사용자 목록에서 사용자를 선택합니다.
4. 오른쪽 상단의 삭제 아이콘을 클릭합니다. ![디바이스 사용자 삭제](../img/v26-1-2/devuserten.png)
5. `확인` 버튼을 클릭합니다. ![디바이스 사용자 삭제](../img/v26-1-2/devusereleven.png)
6. 사용자가 삭제되었습니다!

## 디바이스에 사용자 할당 { #assign-user-to-a-device }
1. Scurid App을 열고 온보딩 과정에서 만든 패스프레이즈로 로그인합니다. ![디바이스 사용자 할당](../img/v23-0-2/login.png)
2. `에이전트`를 클릭하고 사용자를 추가할 에이전트를 선택합니다. 에이전트를 선택하려면 에이전트 모달을 클릭합니다. ![디바이스 사용자 할당](../img/v26-1-3/ko/agents-card-dark.png#only-dark) ![디바이스 사용자 할당](../img/v26-1-3/ko/agents-card-light.png#only-light).
3. `사용자 액세스` 탭을 클릭합니다. ![디바이스 사용자 할당](../img/v26-1-3/ko/agent-user-access-dark.png#only-dark) ![디바이스 사용자 할당](../img/v26-1-3/ko/agent-user-access-light.png#only-light).
4. `사용자 액세스` 섹션 아래에 사용 가능한 사용자 목록이 표시됩니다.
5. 추가할 사용자의 맨 오른쪽에 있는 추가 아이콘을 클릭합니다. ![디바이스 사용자 할당](../img/v26-1-2/devusertwentyfour.png).
6. 이제 사용자가 디바이스에 추가되었습니다. ![디바이스 사용자 할당](../img/v26-1-2/devusertwentyfive.png).