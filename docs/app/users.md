---
hide:
  - navigation
  - toc
---

<div class="sg" markdown>

# Team members and device users

Enroll a device user who signs in with a username and password.

1. **Open Users.** <span class="sg-d">In the **Settings** menu, click **Users**.</span><span class="sg-p">On the **Manage** tab, tap **Users**.</span>
2. **Add a user.** On **Device Users**, <span class="sg-d">click</span><span class="sg-p">tap</span> **Add user**.
3. **Choose the method.** <span class="sg-d">Select **With Username and Password**.</span><span class="sg-p">Tap **Username & password**.</span>
4. **Enter the details.** Fill in the user's email, first name, last name, username and password.
5. **Enroll.** <span class="sg-d">Click **Enroll**.</span><span class="sg-p">Tap **Enroll user**.</span> A confirmation message appears and the user is enrolled.

</div>
<script type="application/json" class="sg-data">
{"screens": [
  {"nav": "Users", "title": "Users", "body": [{"t": "text", "text": "Manage your users.", "muted": true}, {"t": "tabs", "items": ["Device Users", "Team Members"], "on": 0}, {"t": "field", "placeholder": "Search by name or email"}, {"t": "buttons", "items": [{"label": "Add user", "primary": true}]}], "phone": {"title": "Manage", "body": [{"t": "text", "text": "People & permissions", "muted": true}, {"t": "rows", "items": [{"label": "Users", "hl": true}, {"label": "Roles"}]}, {"t": "text", "text": "Workspace", "muted": true}, {"t": "rows", "items": [{"label": "Organizations"}]}]}},
  {"nav": "Users", "title": "Users", "body": [{"t": "text", "text": "Manage your users.", "muted": true}, {"t": "tabs", "items": ["Device Users", "Team Members"], "on": 0}, {"t": "field", "placeholder": "Search by name or email"}, {"t": "buttons", "items": [{"label": "Add user", "primary": true, "hl": true}]}], "phone": {"crumb": "Manage", "body": [{"t": "tabs", "items": ["Device Users", "Team Members"], "on": 0}, {"t": "field", "placeholder": "Search name or email"}, {"t": "buttons", "items": [{"label": "Add user", "primary": true, "hl": true}]}]}},
  {"nav": "Users", "title": "Users", "body": [{"t": "text", "text": "Manage your users.", "muted": true}, {"t": "tabs", "items": ["Device Users", "Team Members"], "on": 0}, {"t": "field", "placeholder": "Search by name or email"}, {"t": "buttons", "items": [{"label": "Add user", "primary": true}]}], "dialog": {"title": "Add a new Device User", "body": [{"t": "rows", "items": [{"label": "With Facial Biometric"}, {"label": "With Username and Password", "hl": true}]}]}, "phone": {"crumb": "Manage   /   Users", "title": "Add Device User", "dialog": null, "body": [{"t": "rows", "items": [{"label": "Facial biometric enrollment"}, {"label": "Username & password", "hl": true}]}]}},
  {"nav": "Users", "title": "Users", "body": [{"t": "text", "text": "Manage your users.", "muted": true}, {"t": "tabs", "items": ["Device Users", "Team Members"], "on": 0}, {"t": "field", "placeholder": "Search by name or email"}, {"t": "buttons", "items": [{"label": "Add user", "primary": true}]}], "dialog": {"title": "Add a new Device User", "body": [{"t": "field", "value": "operator@example.com", "placeholder": "Email", "hl": true}, {"t": "field", "placeholder": "First Name"}, {"t": "field", "placeholder": "Last Name"}, {"t": "field", "placeholder": "Username"}, {"t": "field", "placeholder": "Password"}], "actions": [{"label": "Cancel"}, {"label": "Enroll", "primary": true}]}, "phone": {"crumb": "Manage   /   Users", "title": "Enroll with credentials", "dialog": null, "body": [{"t": "field", "label": "Email", "value": "operator@example.com", "hl": true}, {"t": "field", "label": "First name", "value": "Test"}, {"t": "field", "label": "Last name", "value": "Operator"}, {"t": "field", "label": "Username", "value": "operator01"}, {"t": "field", "label": "Password", "value": "••••••••••••••"}]}},
  {"nav": "Users", "title": "Users", "body": [{"t": "text", "text": "Manage your users.", "muted": true}, {"t": "tabs", "items": ["Device Users", "Team Members"], "on": 0}, {"t": "field", "placeholder": "Search by name or email"}, {"t": "buttons", "items": [{"label": "Add user", "primary": true}]}], "dialog": {"title": "Add a new Device User", "body": [{"t": "field", "value": "operator@example.com", "placeholder": "Email"}, {"t": "field", "value": "Test", "placeholder": "First Name"}, {"t": "field", "value": "Operator", "placeholder": "Last Name"}, {"t": "field", "value": "operator01", "placeholder": "Username"}, {"t": "field", "value": "••••••••••••••", "placeholder": "Password"}], "actions": [{"label": "Cancel"}, {"label": "Enroll", "primary": true, "hl": true}]}, "phone": {"crumb": "Manage   /   Users", "title": "Enroll with credentials", "dialog": null, "body": [{"t": "field", "label": "Username", "value": "operator01"}, {"t": "field", "label": "Password", "value": "••••••••••••••"}, {"t": "buttons", "items": [{"label": "Enroll user", "primary": true, "hl": true}]}]}}
]}
</script>

Using Scurid Server and App you can create and invite users in your organization to work with you.

### Pre-requisites
Ensure that you have successfully installed and configured Scurid Server and App.

## Creating and inviting a user
1. Open Scurid App and login with your passphrase created during the onboarding process. ![onboarding process](../img/v23-0-2/login.png)
2. Click on `Settings` then `Users`, open the **Team Members** tab and click on **Add team member**. ![onboarding process](../img/v26-1-3/users-team-dark.png#only-dark) ![onboarding process](../img/v26-1-3/users-team-light.png#only-light)
3. Fill in the required details and click on `Invite`. ![onboarding process](../img/v26-1-3/user-invite-team-dark.png#only-dark) ![onboarding process](../img/v26-1-3/user-invite-team-light.png#only-light)
4. The user will receive an email with an invite code valid for 24hrs. If the user fails to complete the invitation process within 24hrs, you can resend the invite code by filling up the invite form.

## Accepting an invite
1. Download the app from [Downloads](https://scurid.com/downloads)
2. Launch the app and toggle to `Sign in`
3. Click on ![Accept your invitation](../img/v23-0-2/scurid-launch.png)
4. Enter the server and port your were invited to and click on `Next`. ![Accept your invitation](../img/v23-0-2/existing-server-info.png)
5. Complete the form, including the invite code you received in your email and click on `Next`. ![Accept your invitation](../img/v23-0-2/accept-user-invite-form.png)
6. Once done, app will reload to show the login page. Click on `Sign in` and login with your email and password you just created. ![Accept your invitation](../img/v23-0-2/invited-user-login.png)

## Add a Device User

### Add a Device User with Username and Password

The steps are in the guide at the top of this page. Before you start, open Scurid App and login with your passphrase created during the onboarding process.

![onboarding process](../img/v23-0-2/login.png)

![onboarding process](../img/v26-1-3/users-device-dark.png#only-dark) ![onboarding process](../img/v26-1-3/users-device-light.png#only-light)

![device user registration](../img/v26-1-3/user-add-options-dark.png#only-dark) ![device user registration](../img/v26-1-3/user-add-options-light.png#only-light)

![device user registration](../img/v26-1-3/user-add-credentials-dark.png#only-dark) ![device user registration](../img/v26-1-3/user-add-credentials-light.png#only-light)

A confirmation message appears and the user is enrolled.

![device user registration](../img/v26-1-2/devuserfour.png)

The newly added user can be seen in the list.

![device user registration](../img/v26-1-2/devuserfive.png)

### Add a Device User with Biometrics
1. Open Scurid App and login with your passphrase created during the onboarding process. ![device user registration](../img/v23-0-2/login.png)
2. Click on `Users`. ![device user registration](../img/v26-1-3/users-device-dark.png#only-dark) ![device user registration](../img/v26-1-3/users-device-light.png#only-light)
3. Click on `Add user` button, a pop up box will appear.
4. Select `With Facial Biometric`. ![device user registration](../img/v26-1-3/user-add-options-dark.png#only-dark) ![device user registration](../img/v26-1-3/user-add-options-light.png#only-light)
5. Fill up the form with details of the user and click `Enroll` . ![device user registration](../img/v26-1-3/user-add-biometric-dark.png#only-dark) ![device user registration](../img/v26-1-3/user-add-biometric-light.png#only-light)
6. An invite will be delivered on the provided email. ![device user registration](../img/v26-1-2/devuserfifteen.png).
7. Go to the link provided in the email and click on `Continue` . ![device user registration](../img/v26-1-2/devusersixteen.png).
8. Accept the terms and conditions by clicking on `Accept`. ![device user registration](../img/v26-1-2/devuserseventeen.png).
9. Grant web camera access. ![device user registration](../img/v26-1-2/devusereighteen.png).
10. Allow the portal to capture the user's facial biometrics. ![device user registration](../img/v26-1-2/devusertwenty.png).
11. A confirmation message will be provided. ![device user registration](../img/v26-1-2/devusertwentyone.png).
12. The user shall now appear in the list of Device Users.

## Reset Password of a Device User
### Reset Password of a Device User with Username and Password
1. Open Scurid App and login with your passphrase created during the onboarding process. ![device user password reset](../img/v23-0-2/login.png)
2. Click on `Users`. ![device user password reset](../img/v26-1-3/users-device-dark.png#only-dark) ![device user password reset](../img/v26-1-3/users-device-light.png#only-light)
3. Select the user from the list of registered users.
4. Click on Reset password. ![device user password reset](../img/v26-1-2/devusersix.png)
5. Click on Send code. ![device user password reset](../img/v26-1-2/devuserseven.png)
6. A code will be delivered on the registered email of the user.
7. Fill up the password reset form with new password and received code, and click on `Update password` button. ![device user password reset](../img/v26-1-2/devusernine.png)
8. The password is reset now!

## Delete a Device User
1. Open Scurid App and login with your passphrase created during the onboarding process. ![device user deletion](../img/v23-0-2/login.png)
2. Click on `Users`. ![device user deletion](../img/v26-1-3/users-device-dark.png#only-dark) ![device user deletion](../img/v26-1-3/users-device-light.png#only-light)
3. Select the user from the list of registered users.
4. Click on delete icon on the top right hand side. ![device user deletion](../img/v26-1-2/devuserten.png)
5. Click on `Confirm` button. ![device user deletion](../img/v26-1-2/devusereleven.png)
6. The user is deleted!

## Assign User to a Device
1. Open Scurid App and login with your passphrase created during the onboarding process. ![device user assignment](../img/v23-0-2/login.png)
2. Click on `Agents` and select an agent to which the user has to be added. To select the agent, click on the agent modal. ![device user assignment](../img/v26-1-3/agents-card-dark.png#only-dark) ![device user assignment](../img/v26-1-3/agents-card-light.png#only-light).
3. Click on the `User Access` tab. ![device user assignment](../img/v26-1-3/agent-user-access-dark.png#only-dark) ![device user assignment](../img/v26-1-3/agent-user-access-light.png#only-light).
4. A list of available users will be shown under `User Access` section.
5. Click on the addition icon available at the extreme right of the candidate user. ![device user assignment](../img/v26-1-2/devusertwentyfour.png).
6. The user is now added to the device. ![device user assignment](../img/v26-1-2/devusertwentyfive.png).