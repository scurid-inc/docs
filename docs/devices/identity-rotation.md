# Rotate device identities

!!! warning "Beta"
    Available in v26.1.3 beta builds. Details can change before general availability.

Set a rotation policy so an agent replaces its identity on a schedule, and follow the lineage from the original identity to the current one.

## How rotation works

A rotation policy belongs to one agent and applies to the agent's own identity. An agent without a policy keeps its identity and never rotates.

Once a policy is saved, this happens without further action from you:

1. The server delivers the policy to the agent. The agent receives it when it connects and again whenever you change it.
2. When the rotation is due to start, the agent creates a new identity and registers it with the server, naming the identity it replaces.
3. The server checks that the request comes from the holder of both identities, deactivates the replaced identity and approves the new one.
4. The server moves the policy to the new identity, so the next rotation is scheduled from this one.
5. The agent switches to the new identity and restarts.

The agent stays in the **Approved** list throughout. You do not approve the new identity by hand.

The schedule counts from the time the policy was first saved for the current identity. Editing the policy later does not move that starting point. After a rotation, the schedule counts from the rotation.

Three dates follow from the policy:

| Date | When | What happens |
|---|---|---|
| Starts | **Rotate every** minus **Start rotation before** | The agent starts the replacement. |
| Due | **Rotate every** | The identity has reached its intended lifetime. |
| Forced | **Rotate every** plus **Force rotation after overdue** | The replacement is forced if it has not happened yet. |

For example, with **Rotate every** set to 90 days, **Start rotation before** set to 7 days and **Force rotation after overdue** set to 3 days, a policy saved on 1 January gives: starts 25 March, due 1 April, forced 4 April.

## Before you begin

- You must be signed in as an administrator to save a policy.
- The agent must be approved. The policy is delivered to approved agents only.
- The agent must be able to reach the server's MQTT port, `8883` by default. The policy is delivered over that connection. See [Ports](../reference/ports.md).

## Set a rotation policy

1. Go to **Agents** and open the agent.
2. Select the **General info** tab and scroll to **IDENTITY ROTATION**.
3. Enter the number of days for **Rotate every**, **Start rotation before**, **Force rotation after overdue** and **Accept replaced identity for**.
4. Leave **Algorithm** set to **ECDSA**.
5. Click the save icon next to the **IDENTITY ROTATION** heading.

The App shows "Identity rotation saved". **Next rotation** shows the three dates, for example `Starts 25/03/2027 · Due 01/04/2027 · Forced 04/04/2027`, and the **Identity lineage** panel appears below the fields.

If you change the policy later, the agent checks straight away whether a rotation is now due under the new values.

Each change to a policy is recorded in the identity log.

## Policy fields

All durations are whole days.

| Field | Meaning | Allowed values |
|---|---|---|
| **Rotate every** | How long an identity is used before the agent replaces it. | 1 or more |
| **Start rotation before** | How early the agent starts the replacement, so the new identity is ready in time. | 0 or more, and less than **Rotate every** |
| **Force rotation after overdue** | How long an identity may stay in use past its due date before the replacement is forced. | 0 or more |
| **Algorithm** | Key algorithm of the identity created at the next rotation. | **ECDSA** |
| **Accept replaced identity for** | How long the replaced identity can still be used after a rotation. | 0 or more |
| **Next rotation** | Read-only. The start, due and forced dates, counted from when the policy was first saved for this identity. Dates in the past mean the rotation is already due. Shows "Not set" when no policy is saved. | |

The App reports these errors next to a field:

| Message | Cause |
|---|---|
| "At least 1 day" | **Rotate every** is empty or 0. |
| "Shorter than Rotate every" | **Start rotation before** is equal to or greater than **Rotate every**. |
| "Whole days" | The field is empty or not a whole number. |

If saving fails with "Only an administrator can change identity rotation", sign in with an administrator account.

## View identity lineage

The **Identity lineage** panel shows where the agent's current identity came from and when it will be replaced.

1. Go to **Agents** and open the agent.
2. Select the **General info** tab and scroll below the **IDENTITY ROTATION** fields.

The panel appears once a policy is saved. It contains up to four boxes:

| Box | Shows |
|---|---|
| **POLICY** | The rotation interval, when the policy was saved and by whom. |
| **ORIGINAL IDENTITY** | The identity that the current one replaced, marked **Deactivated**, with the time of the rotation. Shown only after a rotation has happened. |
| **CURRENT IDENTITY** | The identity the agent uses now, marked **Active**, and since when. |
| **NEXT ROTATION** | The due date of the next rotation, marked **Scheduled**, with its start and forced dates. Shown only while the start date is in the future. |

Identities are shortened in the panel. Hover over one to see the full DID.

Data that the replaced identity signed before it was deactivated still verifies. See [Identity lifecycle](identity-lifecycle.md#deactivated-and-compromised).

## Rotation after a compromise

A scheduled rotation replaces a healthy identity. If you believe a device's private key has been exposed, do not wait for the schedule. The server API lets an administrator mark the identity as compromised with `MarkDIDCompromised`, review what it signed with `GetCompromisedDIDReport`, and approve a replacement with `ApproveNewDIDAfterCompromise`. These operations are not available in the App.

!!! note "Draft"
    This section is being written.

## What older agents do

!!! note "Draft"
    This section is being written.
