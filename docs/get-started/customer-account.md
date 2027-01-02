# Sign up and set up your customer account

Create your Scurid account on scurid.com, then use the dashboard to choose a plan, invite your colleagues and see your servers.

A **customer account** stands for your company. Several people can belong to one customer account, and every server your company registers is listed under it.

## Before you begin

- You need an email address you can read, or a Google account.
- If a colleague already has a customer account for your company, do not sign up a second one. Ask an admin of that account to [invite you](#invite-your-colleagues).

## Sign up

1. Go to [scurid.com/dashboard/register](https://www.scurid.com/dashboard/register), or click **Get started** on scurid.com.
2. Choose how you sign up:

    === "With Google"

        Click **Continue with Google** and pick your Google account.

    === "With email and password"

        1. Fill in **First name**, **Last name** and **Email**.
        2. Select your country.
        3. If you sign up for a company, tick **Are you registering as a company?** and fill in **Company name (optional)**. The customer account gets this name.
        4. Choose a **Password** of at least 8 characters.
        5. Click **Continue**. You are taken to the log in page.

![The sign up page on scurid.com](../img/v26-1-3/dashboard-sign-up.png)

If the page says "An account with this email address already exists", [log in](#log-in) instead.

## Log in

Go to [scurid.com/dashboard/login](https://www.scurid.com/dashboard/login). There are three ways to log in:

| Way | What you do |
| --- | --- |
| Google | Click **Continue with Google**. |
| Email and password | Fill in **Email** and **Password**, then click **Continue**. |
| Emailed link | Fill in **Email** and click **Email me a sign-in link**. Open the link in the email. The link works once and expires in 15 minutes. |

![The log in page on scurid.com](../img/v26-1-3/dashboard-login.png)

## Create your customer account

If you are signed in and do not belong to a customer account yet, the dashboard opens **Create your customer account**. This happens, for example, the first time you sign up with Google.

1. Fill in **Company name**.
2. Click **Continue**.

You are the first admin of the new customer account.

!!! note "Joining colleagues?"
    Do not create a second customer account for the same company. Ask an admin of the existing account to invite your email address.

## The dashboard

After you log in, the dashboard shows the name of your customer account and three tabs.

| Tab | What it is for |
| --- | --- |
| **Plan** | See your current plan and change it. |
| **Members** | See who belongs to the customer account, and invite people. |
| **Servers** | See the Scurid Servers registered for the customer account. |

### Admins and members

Every person in a customer account is an **Admin** or a **Member**.

| | Admin | Member |
| --- | --- | --- |
| See the plan, the people and the servers | Yes | Yes |
| Change the plan | Yes | No |
| Invite people, change roles, remove people | Yes | No |
| Confirm, rename and mark servers | Yes | No |

A customer account can have several admins. A member sees the names of the admins on the **Plan** tab, under **Plan changes**.

## Choose a plan

1. Open the **Plan** tab.
2. Under **Select your plan type**, pick a plan and click **Continue**.
3. For a paid plan, complete the payment on the checkout page that opens.

The dashboard shows "Your plan has been updated." when the change is done. Your plan is then listed under **Current Plan**, with a **Visit downloads page** button that takes you to the Scurid software downloads.

## Invite your colleagues

Only an admin can invite people.

1. Open the **Members** tab.
2. Under **Invite**, fill in the **Email** of your colleague.
3. Choose **Member** or **Admin**.
4. Click **Send invite**.

![The Members tab of the dashboard](../img/v26-1-3/dashboard-members.png)

Your colleague receives an email with an invite link. The open invite is listed under **Invites** until it is accepted. An invite is valid for 7 days.

If the dashboard says "Invite saved, email not sent", copy the invite link shown on the page and send it yourself. The link works only for the invited email address.

### Accept an invite

1. Open the link in the invite email. The page shows the **Invited email** and who invited you.
2. Sign in with the invited email address: with Google, with **Email me a sign-in link**, or with **Log in with a password**.
3. You join the customer account and can click **Go to dashboard**.

If the page says "This invite was sent to a different email", click **Log out and sign in again** and use the email address that received the invite.

### Manage people

Under **People**, an admin can:

- **Make admin** or **Make member**: change a person's role.
- **Remove**: take a person out of the customer account.

Each person can set a new password for themselves with **Change password**.

## See your servers

Open the **Servers** tab. Each row shows a server's name, its identifier (`did:scurid:…`), the email address it was registered with, the date, and its state.

![The Servers tab of the dashboard](../img/v26-1-3/dashboard-servers.png)

| State | Meaning |
| --- | --- |
| **Waiting** | A new server was registered with the email address of a person in your customer account. An admin has not confirmed it yet. |
| **Confirmed** | An admin confirmed that the server belongs to your company. |
| **Not in use** | An admin marked the server as no longer used. |

An admin can do the following:

- **Confirm**: accept a waiting server as yours.
- **Not ours**, then **Confirm not ours**: reject a waiting server that does not belong to your company.
- **Rename**: give the server a name, so you can tell your servers apart.
- **Mark not in use** and **Mark in use**: record whether a server is still used.

If no server is registered yet, the tab says "No server is registered for this account yet." To register your first server, follow the [Quickstart](../quickstart/quickstart-on-premise.md).

## Get help

If sign up, log in or an invite fails with a message that the problem is on our side, write to [support@scurid.cloud](mailto:support@scurid.cloud).
