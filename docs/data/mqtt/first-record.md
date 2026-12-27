# Receive your first record

!!! warning "Beta"
    Available in v26.1.3 beta builds. Details can change before general availability.

Follow one record from a device to an MQTT client, from start to finish. The steps use one agent, one subscriber named `my-system` and the JSON format.

## Before you begin

- You are signed in to the Scurid App as an administrator.
- An [Edge Agent is installed](../../devices/install-edge-agent.md) on a device and [approved](../../devices/approve-devices.md).
- **Settings > General** shows the **Customer data address** row. If it does not, the server does not offer MQTT delivery.
- The computer that receives the data has `openssl` and `mosquitto_sub`, version 1.6 or later:

    === "macOS"

        ```shell
        brew install mosquitto
        ```

    === "Debian and Ubuntu"

        ```shell
        sudo apt install mosquitto-clients openssl
        ```

- The device has [grpcurl](https://github.com/fullstorydev/grpcurl#installation), to send a test record.

## 1. Put the agent in an organization

A subscriber receives data from the agents of one organization, so do this first.

1. Open **Organizations** and select the organization.
2. Click **Add Device**, select the agent and click **Add Selected**.

You can skip this step. The agent is then listed under **No organisation**, and the organization segment of its topic is `_`.

## 2. Create a data structure

1. Open **Data > Storage Metadata** and click **New data structure**.
2. In **Name**, enter `my_sensor`.
3. In **Fields**, keep the four reserved fields and add `temperature` and `status`:

    ```json
    {
      "agent_did": "STRING",
      "agent_timestamp": "INT",
      "agent_signature": "STRING",
      "agent_raw_data": "STRING",
      "temperature": "FLOAT",
      "status": "STRING"
    }
    ```

4. Click **Create**.

## 3. Set the agent to MQTT

1. Open **Devices > Agents** and select the agent.
2. Open the **Data Storage** tab.
3. Under **Data Destination**, choose **MQTT**.
4. Under **Data Schema Template**, select `my_sensor` and its **Version**. Leave **Sign records** on.
5. Click **Update**.

!!! warning
    You cannot change the destination type of an agent after you save it. Use an agent that does not have to store data in a database.

## 4. Create a key and a certificate request

On the computer that receives the data, run this in an empty folder:

```shell
openssl req -new -newkey ec -pkeyopt ec_paramgen_curve:P-256 \
  -pkeyopt ec_param_enc:named_curve -nodes \
  -keyout my-system.key -out my-system.csr -subj "/CN=my-system"
```

This creates `my-system.key`, which stays on this computer, and `my-system.csr`.

## 5. Add the subscriber

1. Open **Settings > General**. In the **Subscribers** row, click **Manage**, then **Add subscriber**.
2. In **Name**, enter `my-system`. The App names the certificate file after it.
3. Choose the **Organisation** and select the agent. If the agent is not listed, see [Create the subscriber](add-subscriber.md#create-the-subscriber).
4. Set **Message format** to **JSON** and click **Continue**.
5. Select **Upload a CSR**, click **Choose file** and select `my-system.csr`.
6. Click **Issue certificate**.
7. Click **Save certificate** and **Save Scurid CA**. Save `my-system.crt` and `scurid-ca.pem` in the folder that holds `my-system.key`.
8. Note the **Address** and **Topic** under **Connect**, then click **Done**.

## 6. Connect

In the same folder, run this command with your own address and topic:

```shell
mosquitto_sub -h scurid.example.com -p 443 --tls-alpn mqtt \
  --cafile scurid-ca.pem --cert my-system.crt --key my-system.key \
  -q 1 -v -t "scurid/v1/data/<organization>/#"
```

The command prints nothing until a record arrives. Leave it running.

## 7. Send a record

On the device, run this command with the DID of your agent. The App shows it as **Agent Identity** on the agent's **General info** tab.

![Agent General info tab](../../img/v26-1-3/agent-general-info-dark.png#only-dark)
![Agent General info tab](../../img/v26-1-3/agent-general-info-light.png#only-light)

```shell
grpcurl -plaintext -d '{
  "agentDID": "did:scurid:0x0000000000000000000000000000000000000000",
  "data": ["{\"temperature\": 21.5, \"status\": \"ok\"}"]
}' localhost:4040 edgeagentapis.v1.ScuridEdgeAgentAPI/SendDeviceDataWithCustomFields
```

The call returns `"result": true`. If it returns an error right after step 3, wait until the agent has checked in with the server, 10 seconds by default, and try again.

## 8. Check the result

`mosquitto_sub` prints the topic and the record:

```
scurid/v1/data/<organization>/<agent DID>/my_sensor/1 {"envelopeVersion":1, ...}
```

The `payload` field holds the row you sent, encoded in Base64. Decoded, it reads:

```json
{"temperature": 21.5, "status": "ok"}
```

In the App, **Data > Device Data > MQTT delivery** shows the subscriber as **Connected** and the record as **Delivered**.

If nothing arrives, see [Troubleshooting](connect-client.md#troubleshooting).

## Next steps

- [Connect your own client in Python or Go](connect-client.md)
- [Read the message format](message-format.md)
- [Verify record signatures](verify-signatures.md)
