# Eclipse hawkBit { #eclipse-hawkbit }

승인된 디바이스가 hawkBit 타깃 키를 받도록 Scurid를 hawkBit에 연결합니다.

## 작동 방식 { #how-it-works }

[Eclipse hawkBit](https://eclipse.dev/hawkbit/)은 타깃이라고 부르는 디바이스에 소프트웨어 업데이트를 배포합니다. 각 타깃은 자체 보안 토큰으로 인증합니다. Scurid가 타깃을 대신 생성하고 토큰을 디바이스에 전달하므로, 토큰을 디바이스에 수동으로 복사할 필요가 없습니다.

1. Scurid App에 hawkBit URL과 자격 증명을 저장합니다. 그러면 Scurid Server가 hawkBit에서 타깃 토큰 인증을 켭니다.
2. 에이전트에 hawkBit을 활성화합니다. Scurid Server가 hawkBit Management API를 통해 해당 에이전트의 타깃을 생성합니다.
3. hawkBit이 새 타깃의 보안 토큰을 반환합니다. Scurid Server는 이를 에이전트와 함께 저장합니다.
4. Edge Agent는 다음에 서버와 동기화할 때 토큰을 받아 디바이스에 저장합니다.

Scurid가 생성하는 타깃에는 다음 값이 지정됩니다.

| hawkBit 필드 | 값 |
|---|---|
| Controller ID | 에이전트의 ID. 예: `did:scurid:0x…` |
| Name | `:`을 `_`로 바꾼 에이전트의 ID |
| Description | `created from scurid platform` |

## 시작하기 전에 { #before-you-begin }

- Scurid Server가 네트워크로 접근할 수 있는, 실행 중인 hawkBit 업데이트 서버.
- 타깃을 생성하고 시스템 구성을 변경할 수 있는 hawkBit 사용자.
- Scurid 관리자 계정. 관리자만 연동 설정을 저장할 수 있습니다.
- [승인된 에이전트](../devices/approve-devices.md).

## App에서 hawkBit 구성 { #configure-hawkbit-in-the-app }

1. Scurid App에서 **Settings > Integrations**로 이동합니다.
2. **Hawkbit** 카드에서 **Configure**를 클릭합니다.
3. **Hawkbit URL**에 hawkBit 서버의 기본 URL을 `/`로 끝나게 입력합니다. 예: `https://hawkbit.example.com/`.
4. hawkBit **Username**과 **Password**를 입력합니다.
5. **Save**를 클릭합니다.

!!! note
    URL은 `/`로 끝나야 합니다. 서버는 입력한 값 바로 뒤에 hawkBit API 경로를 덧붙입니다.

저장하면 Scurid Server가 hawkBit에서 `authentication.targettoken.enabled`를 `true`로 설정하여 타깃이 보안 토큰으로 인증할 수 있게 합니다.

## 에이전트에 hawkBit 활성화 { #enable-hawkbit-for-an-agent }

1. **Agents**로 이동하여 에이전트를 엽니다.
2. **Integrations** 탭을 엽니다.
3. **Hawkbit** 스위치를 켭니다.

Scurid Server가 hawkBit에 타깃을 생성하고 보안 토큰을 저장합니다. 에이전트는 다음 동기화 때 토큰을 받으며, 동기화는 기본적으로 10초마다 수행됩니다([에이전트 플래그](../agent/flags.md)의 `-syncrate` 참조).

## 확인 { #verify }

1. hawkBit Management UI에서 타깃 목록을 엽니다. 컨트롤러 ID가 에이전트의 ID인 타깃이 목록에 있습니다.
2. 디바이스에서 에이전트의 저장소 디렉터리(`-store`, 기본값 `./store`)에 있는 `config.yaml`을 엽니다. 토큰은 `IntegrationDetails` 아래에 `HawkbitTargetSecretKey`로 저장되어 있습니다.

    ```yaml
    IntegrationDetails:
      HawkbitTargetSecretKey: <security token>
      IntegrationStatus:
        HawkbitEnabled: true
    ```

이제 디바이스의 hawkBit 클라이언트가 컨트롤러 ID와 보안 토큰을 사용하여 hawkBit에 연결할 수 있습니다.

타깃이 나타나지 않으면 URL이 `/`로 끝나는지, Scurid Server가 hawkBit에 접근할 수 있는지, hawkBit 사용자에게 타깃 생성 권한이 있는지 확인하세요.
