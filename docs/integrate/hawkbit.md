# Eclipse hawkBit

Connect Scurid to hawkBit so approved devices receive a hawkBit target key.

## How it works

[Eclipse hawkBit](https://eclipse.dev/hawkbit/) rolls out software updates to devices, which it calls targets. Each target authenticates with its own security token. Scurid creates the target for you and delivers the token to the device, so you do not copy tokens to devices by hand.

1. You save the hawkBit URL and credentials in the Scurid App. The Scurid Server then turns on target token authentication in hawkBit.
2. You enable hawkBit for an agent. The Scurid Server creates a target for it through the hawkBit Management API.
3. hawkBit returns the security token of the new target. The Scurid Server stores it with the agent.
4. The Edge Agent receives the token the next time it syncs with the server and saves it on the device.

The target that Scurid creates has these values:

| hawkBit field | Value |
|---|---|
| Controller ID | The agent's identity, for example `did:scurid:0x…` |
| Name | The agent's identity with `:` replaced by `_` |
| Description | `created from scurid platform` |

## Before you begin

- A running hawkBit update server that the Scurid Server can reach over the network.
- A hawkBit user that can create targets and change the system configuration.
- A Scurid administrator account. Only administrators can save integration settings.
- An [approved agent](../devices/approve-devices.md).

## Configure hawkBit in the App

1. In the Scurid App, go to **Settings > Integrations**.
2. On the **Hawkbit** card, click **Configure**.
3. In **Hawkbit URL**, enter the base URL of your hawkBit server, ending with a `/`. For example, `https://hawkbit.example.com/`.
4. Enter the hawkBit **Username** and **Password**.
5. Click **Save**.

!!! note
    End the URL with `/`. The server appends the hawkBit API path directly to the value you enter.

When you save, the Scurid Server sets `authentication.targettoken.enabled` to `true` in hawkBit, so that targets can authenticate with their security token.

## Enable hawkBit for an agent

1. Go to **Agents** and open the agent.
2. Open the **Integrations** tab.
3. Turn on the **Hawkbit** switch.

The Scurid Server creates the target in hawkBit and stores its security token. The agent receives the token at its next sync, which happens every 10 seconds by default (see `-syncrate` in [Agent flags](../agent/flags.md)).

## Verify

1. In the hawkBit Management UI, open the list of targets. A target whose controller ID is the agent's identity is listed.
2. On the device, open `config.yaml` in the agent's store directory (`-store`, `./store` by default). The token is saved as `HawkbitTargetSecretKey` under `IntegrationDetails`:

    ```yaml
    IntegrationDetails:
      HawkbitTargetSecretKey: <security token>
      IntegrationStatus:
        HawkbitEnabled: true
    ```

Your hawkBit client on the device can now use the controller ID and the security token to connect to hawkBit.

If no target appears, check that the URL ends with `/`, that the Scurid Server can reach hawkBit, and that the hawkBit user is allowed to create targets.
