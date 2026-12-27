---
hide:
  - navigation
  - toc
---

<div class="sg" markdown>

# Add a subscriber

Create a subscriber for each system that should receive device data, and issue it a client certificate.

1. **Open General settings.** Open **Settings > General**.
2. **Manage subscribers.** In the **Subscribers** row, click **Manage**.
3. **Add a subscriber.** Click **Add subscriber**.
4. **Name it.** Enter a **Name** of up to 100 characters, for example the name of the receiving system.
5. **Choose the organization.** Choose the **Organisation**. Choose **No organisation** for agents that belong to none.
6. **Select the agents.** Under **Agents**, select every agent whose data the subscriber receives.
7. **Choose the format.** Choose the **Message format**.
8. **Continue.** Click **Continue**. The App creates the subscriber and opens the **Client certificate** step.

</div>
<script type="application/json" class="sg-data">
{"phone": false, "screens": [
  {"nav": "General", "title": "General", "body": [
    {"t": "rows", "chevron": false, "items": [{"label": "Customer data address", "value": "mqtts://scurid.example.com:8883"}]},
    {"t": "field", "label": "Data retention", "value": "7"},
    {"t": "rows", "chevron": false, "items": [{"label": "Subscribers", "action": "Manage"}]}]},
  {"nav": "General", "title": "General", "body": [
    {"t": "rows", "chevron": false, "items": [{"label": "Customer data address", "value": "mqtts://scurid.example.com:8883"}]},
    {"t": "field", "label": "Data retention", "value": "7"},
    {"t": "rows", "chevron": false, "items": [{"label": "Subscribers", "action": "Manage", "hl": true}]}]},
  {"nav": "General", "crumb": "General", "title": "Subscribers", "body": [
    {"t": "buttons", "items": [{"label": "Add subscriber", "hl": true}]},
    {"t": "rows", "chevron": false, "items": [{"label": "Plant historian", "value": "Assembly floor · 2 agents"}]}]},
  {"nav": "General", "crumb": "General   /   Subscribers", "title": "Add subscriber", "body": [
    {"t": "field", "label": "Name", "value": "my-system", "hl": true},
    {"t": "select", "label": "Organisation", "placeholder": "Select"},
    {"t": "select", "label": "Message format", "value": "Protobuf"}]},
  {"nav": "General", "crumb": "General   /   Subscribers", "title": "Add subscriber", "body": [
    {"t": "field", "label": "Name", "value": "my-system"},
    {"t": "select", "label": "Organisation", "value": "Assembly floor", "hl": true},
    {"t": "select", "label": "Message format", "value": "Protobuf"}]},
  {"nav": "General", "crumb": "General   /   Subscribers", "title": "Add subscriber", "body": [
    {"t": "select", "label": "Organisation", "value": "Assembly floor"},
    {"t": "text", "text": "Agents", "muted": true},
    {"t": "check", "label": "Line 01 Rover", "on": true, "hl": true},
    {"t": "check", "label": "Inspection arm", "on": true},
    {"t": "check", "label": "Ground station", "on": false}]},
  {"nav": "General", "crumb": "General   /   Subscribers", "title": "Add subscriber", "body": [
    {"t": "field", "label": "Name", "value": "my-system"},
    {"t": "select", "label": "Organisation", "value": "Assembly floor"},
    {"t": "select", "label": "Message format", "value": "Protobuf", "hl": true}]},
  {"nav": "General", "crumb": "General   /   Subscribers", "title": "Add subscriber", "body": [
    {"t": "select", "label": "Organisation", "value": "Assembly floor"},
    {"t": "select", "label": "Message format", "value": "Protobuf"},
    {"t": "buttons", "items": [{"label": "Continue", "primary": true, "hl": true}]}]}
]}
</script>

!!! warning "Beta"
    Available in v26.1.3 beta builds. Details can change before general availability.

At the end you have the files and settings that system needs to connect.

## Before you begin

- You are signed in to the Scurid App as an administrator. Other users do not see these settings.
- At least one approved agent has **MQTT** as its data destination. See [Choose where device data goes](../storage-destinations.md).
- The agents are in the organization the subscriber is for. See [Add device to Organization](../../app/organisation.md#add-device-to-organization).
- **Settings > General** shows the **Customer data address** row. If it does not, the server does not offer MQTT delivery.

A subscriber receives data from agents of one organization. To deliver agents of several organizations to the same system, create one subscriber per organization.

## Create the subscriber

The steps are in the guide at the top of this page. In the App, the **Subscribers** row and the subscribers list look like this:

![Subscribers row in General settings](../../img/v26-1-3/settings-data-subscribers-dark.png#only-dark) ![Subscribers row in General settings](../../img/v26-1-3/settings-data-subscribers-light.png#only-light)

![Subscribers list](../../img/v26-1-3/subscribers-list-dark.png#only-dark) ![Subscribers list](../../img/v26-1-3/subscribers-list-light.png#only-light)

The App names the certificate files after the subscriber's name: `my-system` gives `my-system.crt`. The **Organisation** list holds the organizations that have MQTT agents.

If an agent is missing from the list, check that its data destination is **MQTT** and that it is in the organization you chose. Then open **Devices > Agents** so that the App loads all agents, and add the subscriber again.

The App creates the subscriber and opens the **Client certificate** step.

!!! note
    The App cannot change a subscriber's agents or message format after it is created. To change them, delete the subscriber and add it again. Agents you set to MQTT later are not added to existing subscribers.

## Choose the message format

The format applies to every message the subscriber receives.

| Format | Message payload | Choose it when |
|---|---|---|
| **Protobuf** | The record in binary Protobuf encoding. This is the default. | Your system decodes Protobuf. Messages are smaller. |
| **JSON** | The record as a JSON object. Binary fields are Base64. | You want to read messages without generated code. |

Both formats carry the same signed record. See [Message format](message-format.md).

## Issue a client certificate

A subscriber authenticates with a client certificate signed by this Scurid Server. There are two ways to get one.

| Option | Where the private key is created | Use it when |
|---|---|---|
| **Upload a CSR** (recommended) | On the receiving system. It never leaves it. | The system's owner can create a certificate signing request. |
| **Generate key and certificate** | On the Scurid Server. You download it once. | You need a working certificate right away, for example for a test. |

In both cases, choose how long the certificate is valid in **Valid for**: **30 days**, **90 days**, **1 year**, **2 years** or **3 years**. The default is 1 year.

## Upload a CSR

1. On the receiving system, create a private key and a certificate signing request (CSR):

    ```shell
    openssl req -new -newkey ec -pkeyopt ec_paramgen_curve:P-256 \
      -pkeyopt ec_param_enc:named_curve -nodes \
      -keyout my-system.key -out my-system.csr -subj "/CN=my-system"
    ```

    Replace `my-system` with the name of your subscriber, so that the key file matches the certificate file and the command the App shows. The server replaces the subject of the CSR, so the name after `CN=` does not matter. Accepted keys are ECDSA P-256, P-384 and P-521, RSA with 2048 bits or more, and Ed25519.

2. In the App, select **Upload a CSR**.
3. Click **Choose file** and select `my-system.csr`, or paste its contents.
4. Choose **Valid for**.
5. Click **Issue certificate**.
6. Click **Save certificate** and **Save Scurid CA**.
7. Click **Done**.

Send the certificate and `scurid-ca.pem` to the owner of the receiving system. The private key `my-system.key` stays there.

## Generate a key and certificate

1. Select **Generate key and certificate**.
2. Choose **Valid for**.
3. Click **Issue certificate**.
4. Click **Save certificate**, **Save private key** and **Save Scurid CA**.
5. Click **Done**.

!!! warning
    The private key is shown once. Scurid keeps no copy. If you lose it, issue a new certificate.

Hand the three files to the owner of the receiving system over a secure channel.

### What the receiving system needs

The **Certificate issued** screen lists everything under **Connect**:

| Item | Where to find it |
|---|---|
| Address | **Address** on the screen, and **Customer data address** in **Settings > General**. |
| Topic | **Topic** on the screen, for example `scurid/v1/data/<organization>/#`. |
| Scurid CA certificate | `scurid-ca.pem`. You can also download it in **Settings > General**, in the **Scurid CA certificate** row. |
| Client certificate | The `.crt` file you saved. |
| Private key | `my-system.key` from the CSR step, or the `.key` file you saved. |

Continue with [Connect an MQTT client](connect-client.md).

## Renew or revoke a certificate

Open the subscriber from **Settings > General > Subscribers**. The **Certificate** card shows the status of the current certificate, for example **Valid until** a date, **Expires in** a number of days, **Expired** or **No certificate**.

To renew:

1. Click **Renew**.
2. Upload a new CSR or generate a new key, as when you issued the first certificate.
3. Click **Issue certificate**.

The earlier certificate keeps working until it expires, so the receiving system can switch to the new one without downtime.

To revoke, for example after a private key was lost, renew the certificate and select **Revoke the current certificates now** before you click **Issue certificate**. Connections that use a revoked certificate are closed at once.

## Disable or delete a subscriber

Open the subscriber from **Settings > General > Subscribers**.

| Action | Effect |
|---|---|
| **Disable** | The subscriber is disconnected at once and cannot connect. Its certificates stay valid. Records keep waiting for it, up to the [retention period](delivery-and-retention.md). Click **Enable** to let it connect again. |
| **Delete** | The subscriber and its delivery position are removed and its certificates stop working. This cannot be undone. |

## See also

- [Connect an MQTT client](connect-client.md)
- [Delivery and retention](delivery-and-retention.md)
- [Monitor data flow](../monitor-data-flow.md)
