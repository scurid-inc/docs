---
hide:
  - navigation
  - toc
---

<div class="sg" markdown>

# Delivery and retention

How the Scurid Server delivers records to a subscriber, and how to set how long records wait for a subscriber that is not connected.

1. **Open General settings.** Open **Settings > General**.
2. **Enter the days.** In **Data retention**, enter the number of days, from 1 to 90.
3. **Save.** Click **Save**.

</div>
<script type="application/json" class="sg-data">
{"phone": false, "screens": [
  {"nav": "General", "title": "General", "body": [
    {"t": "rows", "chevron": false, "items": [
      {"label": "Customer data address", "value": "mqtts://scurid.example.com:8883"}]},
    {"t": "field", "label": "Data retention", "value": "7"},
    {"t": "rows", "chevron": false, "items": [
      {"label": "Subscribers", "action": "Manage"}]},
    {"t": "buttons", "items": [{"label": "Save", "primary": true}]}]},
  {"nav": "General", "title": "General", "body": [
    {"t": "rows", "chevron": false, "items": [
      {"label": "Customer data address", "value": "mqtts://scurid.example.com:8883"}]},
    {"t": "field", "label": "Data retention", "value": "30", "hl": true},
    {"t": "rows", "chevron": false, "items": [
      {"label": "Subscribers", "action": "Manage"}]},
    {"t": "buttons", "items": [{"label": "Save", "primary": true}]}]},
  {"nav": "General", "title": "General", "body": [
    {"t": "rows", "chevron": false, "items": [
      {"label": "Customer data address", "value": "mqtts://scurid.example.com:8883"}]},
    {"t": "field", "label": "Data retention", "value": "30"},
    {"t": "rows", "chevron": false, "items": [
      {"label": "Subscribers", "action": "Manage"}]},
    {"t": "buttons", "items": [{"label": "Save", "primary": true, "hl": true}]}]}
]}
</script>

!!! warning "Beta"
    Available in v26.1.3 beta builds. Details can change before general availability.

The steps above set the retention period. See [Retention](#retention) for what it does.

## Delivery guarantees

- **At least once.** Subscribe at QoS 1. A record you do not acknowledge is delivered again, on the next connection at the latest.
- **Ordered per stream.** A stream is one agent's records for one data structure version. Records of a stream arrive in `seq` order. Records of different streams are interleaved.
- **Duplicates.** Deduplicate on agent, stream and `seq`.
- **Position is kept on the server.** The server remembers the last record you acknowledged in each stream. After a disconnect, a restart of your system or a server restart, delivery continues after that record. This does not depend on an MQTT session, so connect with a clean session.
- **Unsubscribed streams wait.** Records on topics you have not subscribed to stay on the server, within the retention period, until you subscribe.

If you subscribe at QoS 0, delivery is at most once: a record counts as delivered when it is sent.

The server sends up to 1024 records ahead of your acknowledgements on one connection. If your MQTT 5 client announces a lower Receive Maximum, the server uses that value.

## Retention

Records wait for subscribers for a retention period of 1 to 90 days. The default is 7 days. A record is removed once every subscriber of its agent has acknowledged it, or when the period ends, whichever comes first.

A disabled subscriber counts as a subscriber: records keep waiting for it until they expire.

A gap in `seq` means a record expired before it was delivered, or was refused by the server when the agent uploaded it. Treat a gap as missing data. The App shows the number of such records for a subscriber as **Skipped**, and warns before records expire. See [Monitor data flow](../monitor-data-flow.md).

## Set the retention period

You need to be an administrator.

The steps are in the guide at the top of this page.

![Data retention in General settings](../../img/v26-1-3/settings-data-subscribers-dark.png#only-dark) ![Data retention in General settings](../../img/v26-1-3/settings-data-subscribers-light.png#only-light)

The new period applies to records stored from then on. Records already on the server keep the period they were stored with.

The period is one setting for the whole server. It applies to every agent and subscriber.

## New subscribers

A new subscriber receives the records stored after it was created. Records stored before that are not delivered to it.
