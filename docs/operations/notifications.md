# Notifications

!!! warning "Beta"
    Available in v26.1.3 beta builds. Details can change before general availability.

The App shows live notifications for devices waiting for review, for remote-access changes, and for problems with device data and the server. Each notification appears briefly as a banner and stays in the notification center.

## Requirements

- You are signed in to the Scurid App. Notifications start to arrive after you sign in.
- You use an installed Scurid App. Live notifications are not available in a web build of the App.

## Notification center

1. Click the bell icon. The number on the bell is the count of unread notifications.

The **Notifications** panel opens with the newest notification first, grouped under **TODAY** and **EARLIER**. It keeps the 50 most recent notifications.

| To | Do this |
|---|---|
| See only unread notifications | Click **Unread**. To see all of them again, click **All**. |
| Read one notification | Click it. The detail shows the full message and when it happened. |
| Go to the agent or identity | In the detail, click **Open agent →** or **Open identity →**. |
| Mark everything as read | Click **Mark all read**. |

Marking a notification as read only changes how it is shown to you. It does not approve, reject or change anything. A device that is waiting for review still waits.

If the detail shows **Agent unavailable** or **Identity unavailable**, the agent or identity could not be opened. It is no longer available to you, or it could not be loaded. To try again, click **Retry**.

## Notification types

### Agents and identities

| Notification | Sent when |
|---|---|
| **Agent review pending** | An agent registered and is waiting for review. |
| **Agent approved** | An agent was approved and can connect. |
| **Agent rejected** | An agent was rejected. |
| **Agent revoked** | An agent was revoked and can no longer connect. |
| **Agent verified** | An agent passed identity verification. |
| **Agent updated** | The identity record of an agent was updated. |
| **Agent removed** | An agent was removed from the server. |
| *Name* **rotated its identity** | An agent replaced its identity with a new one. |
| **Identity review pending** | A device identity is waiting for review. |
| **Identity approved** | An identity was approved. |
| **Identity rejected** | An identity was rejected or revoked. |
| **Identity verified** | An identity passed verification. |
| **Identity updated** | The record of an identity was updated. |
| **Identity removed** | An identity was removed from the server. |

To act on a pending review, see [Approve devices](../devices/approve-devices.md).

### Remote access

| Notification | Sent when |
|---|---|
| **SSH connected** | Your SSH session to an agent was established. |
| **SSH disconnected** | Your SSH session to an agent ended. |
| **SSH Status:** *status* | The SSH status of an agent changed. |

See [Remote access](../app/ssh.md).

### Device data

Each of these notifications names the agent. A second notification follows when the problem is over.

| Notification | Sent when |
|---|---|
| *Agent* **stopped uploading** | Records are waiting on the agent and the server has confirmed none for 5 minutes, or the agent has not reported for 2 minutes. |
| *Agent* **data refused** | The server is refusing the agent's records, for example because of their signature or data structure. |
| *Agent* **outbox nearly full** | The agent's buffer of unsent records is at least 80% full. |
| *Subscriber* **is behind on** *agent* | A subscriber is more than 5 minutes behind on the agent's data. |
| *Agent* **records expire unread** | Records waiting for a subscriber have used more than 80% of the retention period. |

### Server

Administrators also receive server alerts, for example **Server disk 90% full** or **Agents above normal capacity**. See [Server alerts](server-performance.md#server-alerts).

## Banners

A new notification slides in as a banner for 4 seconds. While you hover over a banner, it stays.

- When several notifications arrive together, one banner summarizes them, for example **3 new notifications**.
- The App leaves at least 15 seconds between two banners.
- No banner is shown while the notification center is open.
- To close a banner early, click its close icon.

A banner for an agent or identity has an **Open agent →** or **Open identity →** link.

## Pause banners

Pause banners when you do not want to be interrupted. The unread count and the notification center keep updating.

1. Open the notification center, or wait for a banner.
2. Click **Pause banners**.
3. Choose **15 minutes**, **1 hour** or **Until I turn them on**.

To turn banners on again, open the notification center and click **Resume banners**.

Notifications that arrive during a pause are not shown as banners afterwards. Find them in the notification center.
