## Scurid App { #scurid-app }

TLS 연결을 통해 데이터가 전송되면 Scurid App에서 디바이스를 승인할 수 있습니다.

Scurid App에 로그인하고 `Identities` 탭을 엽니다.
`Identities` 탭 안에서 `Pending` 탭을 엽니다.
요청이 서버로 올바르게 전송되었다면 등록 요청이 표시됩니다.

![scurid_app_pending](../img/scurid_app_registry_pending.png)

승인할 디바이스를 클릭하고 페이지 하단의 승인 버튼을 클릭합니다

![scurid_app_approve](../img/scurid_app_registry_details.png)

승인 과정에서는 Scurid SSI 서비스에 트랜잭션을 등록하는 데 몇 초가 걸리며, 이 서비스가 다시 분산 원장에 데이터를 등록합니다.

![scurid_app_approval_process](../img/scurid_app_loading_after_approval.png)

승인이 완료되면 Scurid App에서 해당 ID에 대한 확인 메시지를 볼 수 있습니다.
모달 바깥의 아무 곳이나 클릭하면 닫힙니다.

![scurid_app_after_approval_done](../img/scurid_app_after_approval_done.png)

승인된 ID는 `Approved` 탭에 나타납니다.

![scurid_app_approved_tab](../img/scurid_app_approved_tab.png)
