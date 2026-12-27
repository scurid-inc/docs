# Use the Scurid App on iPhone and iPad

!!! note "Availability"
    The Scurid App for iPhone is generally available from v26.1.3.0 in Denmark, Germany, Japan and Korea.

    Get it from the App Store in [Denmark](https://apps.apple.com/dk/app/scurid/id6826872327), [Germany](https://apps.apple.com/de/app/scurid/id6826872327), [Japan](https://apps.apple.com/jp/app/scurid/id6826872327) or [Korea](https://apps.apple.com/kr/app/scurid/id6826872327). It needs iOS 17.0 or later.

Connect the mobile App to your server by scanning a QR code generated in the desktop App, then sign in with your existing account.

## Before you begin

- You need the desktop Scurid App, connected to the server you want to use on mobile.
- You need a user account on that server. The QR code carries the server address and port only. It does not sign you in.
- Your iPhone or iPad must be able to reach the server address and port shown in the desktop App.

## Generate the connection QR code

1. In the desktop App, go to **Settings > General**.
2. Check that **URL** and **Port** show the address your iPhone or iPad will use to reach the server.
3. Click **Generate QR code for mobile app**.

A dialog titled **Scan this with your Scurid mobile app** shows the QR code. Keep it open while you scan.

If you already use the mobile App on another device, you can show the code there instead: go to **Settings > Server connection** and tap **Generate QR code**.

## Scan the code and sign in

1. Open the Scurid App on your iPhone or iPad.
2. On the sign-in screen, tap **Change server information**.
3. Tap **Scan server QR** and scan the code on your desktop screen. You can also choose a saved image of the code.
4. Check the **Server address** and **Port** that were filled in, then continue.
5. Sign in with **Master Passphrase** or **Username & Password**, the same way you do on desktop.

After a successful scan the App shows "Server details filled in. Review them, then continue."

If you were invited to the server and have not created your account yet, tap **Accept your invitation** on the sign-in screen. The **Server Configuration** screen that follows has the same **Scan server QR** button.

## What you can do on mobile

The mobile App has four tabs.

| Tab | What you can do |
|---|---|
| **Agents** | Search, filter by organization and sort agents. Open an agent to see **Overview**, **General info**, **Context**, **Camera**, **Video delivery**, **Identities**, **User Access**, **Organization** and its runtime flags. Use **Agent actions** to approve, reverify or revoke the agent. Select several agents to approve or revoke them together. |
| **Identities** | Search by name or tag. Open an identity to see its details, set **Store locally** and assign tags. Select several identities to approve or revoke them together. |
| **Manage** | **Users**, **Roles** and **Organizations**. |
| **Settings** | **Server connection** (the SSH port and the connection QR code), **Identity approval** (the **Auto Approve** setting), **Server** (load and capacity, for administrators) and **Log out**. |

![Agents](../img/v26-1-3/ios-agents-dark.png#only-dark){ width=150 }![Agents](../img/v26-1-3/ios-agents-light.png#only-light){ width=150 }
![Identities](../img/v26-1-3/ios-identities-dark.png#only-dark){ width=150 }![Identities](../img/v26-1-3/ios-identities-light.png#only-light){ width=150 }
![Manage](../img/v26-1-3/ios-manage-dark.png#only-dark){ width=150 }![Manage](../img/v26-1-3/ios-manage-light.png#only-light){ width=150 }
![Settings](../img/v26-1-3/ios-settings-dark.png#only-dark){ width=150 }![Settings](../img/v26-1-3/ios-settings-light.png#only-light){ width=150 }

The mobile App also shows notifications from the server.

In **Settings > Server connection**, the server URL, port and token expiry are read-only. To connect to a different server, log out, then tap **Change server information** on the sign-in screen.

## Troubleshooting

| Message | What to do |
|---|---|
| "This QR code does not contain valid Scurid server details. Your entries have not changed." | The code is not a Scurid connection code, or its address or port is not valid. Generate a new code from **Settings > General** in the desktop App. |
| "QR scanning could not open. Try again or enter your server details manually." | Try again, or type the **Server address** and **Port** yourself. Use the **URL** and **Port** shown under **Settings > General** on desktop. |
| "No data available to generate QR code." (desktop) | The desktop App has no connection details to put in the code. Check **URL** and **Port** under **Settings > General**. |

If the scan works but you cannot sign in, check that your iPhone or iPad can reach the address in the code. A code generated while the desktop App is connected to `localhost` only works on that computer.
