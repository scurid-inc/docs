---
hide:
  - navigation
  - toc
---

<div class="sg" data-step="1" data-platform="desktop" markdown>
<div class="sg__text" markdown>

# View runtime flags

Check how an approved Edge Agent started without signing in to the device.

<ol class="sg__steps">
<li class="is-on"><button type="button" class="sg__step" aria-current="step"><span class="sg__num">01</span><span class="sg__name">Open an agent</span><span class="sg__how">In <strong>Agents</strong>, select Line 01 Rover from the approved list.</span></button></li>
<li><button type="button" class="sg__step"><span class="sg__num">02</span><span class="sg__name">Find Flags</span><span class="sg__how"><span class="sg-d">Click</span><span class="sg-p">Tap</span> <strong>Flags</strong> below the agent’s name to see its last reported settings.</span></button></li>
<li><button type="button" class="sg__step"><span class="sg__num">03</span><span class="sg__name">Check the interval</span><span class="sg__how">Read <strong>syncrate</strong>. In this example, the agent checks in every 10 seconds.</span></button></li>
</ol>
<p class="sg__now" aria-live="polite">In <strong>Agents</strong>, select Line 01 Rover from the approved list.</p>
<div class="sg__nav"><button type="button" class="sg__back" disabled>Back</button><button type="button" class="sg__next" data-restart="Start again">Next step   →</button></div>

</div>
<div class="sg__panel">
<div class="sg__in">
<div class="sg__bar">
<div class="sg__plat" role="group" aria-label="Preview"><button type="button" data-platform="desktop" aria-pressed="true">Desktop</button><button type="button" data-platform="phone" aria-pressed="false">iPhone</button></div>
<span class="sg__sample">Sample data</span>
</div>
<div class="sg__stage" aria-hidden="true">
<div class="sg-app sg-app--desktop is-on" data-app="desktop">
<div class="sg-win__bar"><i></i><i></i><i></i><span>Scurid</span></div>
<div class="sg-win__body">
<div class="sg-side"><div class="sg-side__logo"></div><em>Devices</em><span class="is-on">Agents</span><span>Identities</span><em>Data</em><span>Device Data</span><span>File Transfer</span></div>
<div class="sg-screens">
<div class="sg-screen is-on" data-screen="1">
<div class="sg-title">Agents</div>
<div class="sg-filter"><b>Approved   3</b><span>Pending   0</span></div>
<div class="sg-agents">
<div class="sg-agent sg-hl" data-go="2"><i></i><span><b>Line 01 Rover</b><small>Assembly floor</small></span></div>
<div class="sg-agent"><i></i><span><b>Inspection arm</b><small>Assembly floor</small></span></div>
<div class="sg-agent"><i></i><span><b>Ground station</b><small>Test site</small></span></div>
</div>
</div>
<div class="sg-screen" data-screen="2">
<div class="sg-loc">Agents</div>
<div class="sg-title">Line 01 Rover<span class="sg-status">Approved</span></div>
<div class="sg-head"><span class="sg-flags sg-hl" data-go="3">Flags</span><span>Scurid Edge Agent</span></div>
<div class="sg-list"><div>Overview</div><div>General info</div><div>Context</div></div>
</div>
<div class="sg-screen" data-screen="3">
<div class="sg-loc">Agents   /   Line 01 Rover</div>
<div class="sg-title">Runtime flags</div>
<div class="sg-table"><div><span>FLAG</span><span>VALUE</span></div><div><span>address</span><span>localhost</span></div><div><span>name</span><span>line01-rover</span></div><div><span>port</span><span>:4040</span></div><div class="sg-hl"><span>syncrate</span><span>10s</span></div></div>
<div class="sg-stamp">Last reported   09:40 UTC</div>
</div>
</div>
</div>
</div>
<div class="sg-app sg-app--phone" data-app="phone">
<div class="sg-phone__display">
<div class="sg-phone__status"><span>9:41</span><i></i><b></b></div>
<div class="sg-screens">
<div class="sg-screen is-on" data-screen="1">
<div class="sg-title">Agents</div>
<div class="sg-filter"><b>Approved   3</b><span>Pending   0</span></div>
<div class="sg-agents">
<div class="sg-agent sg-hl" data-go="2"><i></i><span><b>Line 01 Rover</b><small>Assembly floor</small></span></div>
<div class="sg-agent"><i></i><span><b>Inspection arm</b><small>Assembly floor</small></span></div>
<div class="sg-agent"><i></i><span><b>Ground station</b><small>Test site</small></span></div>
</div>
</div>
<div class="sg-screen" data-screen="2">
<div class="sg-loc">Agents</div>
<div class="sg-title">Line 01 Rover<span class="sg-status">Approved</span></div>
<div class="sg-head"><span class="sg-flags sg-hl" data-go="3">Flags</span><span>Scurid Edge Agent</span></div>
<div class="sg-list"><div>Overview</div><div>General info</div><div>Context</div></div>
</div>
<div class="sg-screen" data-screen="3">
<div class="sg-loc">Agents   /   Line 01 Rover</div>
<div class="sg-title">Runtime flags</div>
<div class="sg-table"><div><span>FLAG</span><span>VALUE</span></div><div><span>address</span><span>localhost</span></div><div><span>name</span><span>line01-rover</span></div><div><span>port</span><span>:4040</span></div><div class="sg-hl"><span>syncrate</span><span>10s</span></div></div>
<div class="sg-stamp">Last reported   09:40 UTC</div>
</div>
</div>
<div class="sg-phone__tabs"><div><span class="is-on">Agents</span><span>Identities</span><span>Manage</span><span>Settings</span></div></div>
</div>
</div>
</div>
</div>
</div>
</div>

!!! warning "Beta"
    Available in v26.1.3 beta builds. Details can change before general availability.

The flags are reported by the agent itself, so you see how the device was started.

## Before you begin

- The agent must be approved. An agent reports its flags only after approval.
- The agent must be able to reach the server's MQTT port, `8883` by default. See [Ports](../reference/ports.md).

## Open the runtime flags

1. Go to **Agents** and open the agent.
2. In the header, below the agent's name, click **Flags**.

A **Runtime flags** panel opens with a table of **FLAG** and **VALUE**, sorted by flag name. The panel is read-only. To change a flag, restart the agent on the device with the new value.

Click **Flags** again or the close button to close the panel.

On iPhone and iPad, open the agent from the **Agents** tab and tap **Flags**.

![Agent details](../img/v26-1-3/ios-agent-detail-dark.png#only-dark){ width=260 }![Agent details](../img/v26-1-3/ios-agent-detail-light.png#only-light){ width=260 }
![Runtime flags](../img/v26-1-3/ios-agent-flags-dark.png#only-dark){ width=260 }![Runtime flags](../img/v26-1-3/ios-agent-flags-light.png#only-light){ width=260 }

## What is reported

The agent reports every command-line flag it accepts, with the value in effect. Flags you did not set are listed with their default value. An empty value is shown as `""`.

For example:

| FLAG | VALUE |
|---|---|
| `address` | `localhost` |
| `name` | `gateway01` |
| `port` | `:4040` |
| `spaaddr` | `scurid.example.com:443` |
| `syncrate` | `10s` |

Values are shown as the agent was started. `mode` and `otainagent` show what was passed on the command line, not which process is handling over-the-air updates at the moment.

See [Agent flags](../agent/flags.md) for what each flag does.

The line at the bottom of the panel shows when the agent last reported, in UTC.

| Panel shows | Meaning |
|---|---|
| **Last reported** with a date and time | The values come from the agent's most recent report. |
| **No flag report yet** and **Awaiting first report** | The server has no report from this agent. The agent may be offline, not yet approved, or running a version that does not report flags. |
| **No flags defined** | The agent reported an empty list. |

## When the values update

The agent sends a report:

- after it is approved
- each time it starts
- each time it reconnects to the server

The server keeps the latest report for each agent, so you can see the flags of an agent that is currently offline.

If a report arrives while the panel is open, the table updates in place and the rows that were added or changed are highlighted for a few seconds.
