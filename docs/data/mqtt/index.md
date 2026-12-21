# Receive device data over MQTT

!!! warning "Beta"
    Available in v26.1.3 beta builds. Details can change before general availability.

Scurid can deliver device data straight to your own systems over MQTT. Each system that receives data is a **subscriber**. A subscriber connects to the Scurid Server with a client certificate and receives the records of the agents it was given, in order. Each record is signed by the agent on the device, unless you turn signing off for that agent.

## How it works

1. An application on the device sends data to the Scurid Edge Agent on the same device.
2. The agent signs each record, stores it on disk and uploads it to the Scurid Server.
3. The server keeps the record until every subscriber of that agent has acknowledged it, or until the retention period ends, whichever comes first.
4. Your MQTT client receives the record on a topic under `scurid/v1/data/<organization>/`.

Delivery is at least once and in order for each agent and data structure. A subscriber that stays away longer than the retention period misses the records that expired in the meantime. See [Delivery and retention](delivery-and-retention.md).

## What you need

- A Scurid Server and Edge Agents that support MQTT delivery.
- An agent whose data destination is **MQTT**. An agent has one destination: its data goes to a database or to MQTT subscribers, not both.
- An MQTT 3.1.1 or MQTT 5 client that supports TLS with a client certificate.

## Set it up

To try it from start to finish with one agent, follow [Receive your first record](first-record.md).

<div class="grid cards" markdown>

-   **Choose MQTT as the destination**

    ---

    Set an agent's data destination to MQTT.

    [Choose MQTT as the destination](../storage-destinations.md)

-   **Add a subscriber**

    ---

    Create a subscriber and issue its certificate.

    [Add a subscriber](add-subscriber.md)

-   **Connect a client**

    ---

    Subscribe and receive your first record.

    [Connect a client](connect-client.md)

-   **Message format**

    ---

    The fields of a data record.

    [Message format](message-format.md)

-   **Verify signatures**

    ---

    Check a record came from the device.

    [Verify signatures](verify-signatures.md)

-   **Delivery and retention**

    ---

    Ordering, duplicates and how long data waits.

    [Delivery and retention](delivery-and-retention.md)

</div>
