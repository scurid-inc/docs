---
hide:
  - navigation
  - toc
---

<div class="sg" markdown>

# Team members and device users

Invite a team member to work with you in the Scurid App.

1. **Open Users.** <span class="sg-d">In the **Settings** menu, click **Users**.</span><span class="sg-p">On the **Manage** tab, tap **Users**.</span>
2. **Open Team Members.** <span class="sg-d">Click</span><span class="sg-p">Tap</span> the **Team Members** tab.
3. **Add a team member.** <span class="sg-d">Click</span><span class="sg-p">Tap</span> **Add team member**.
4. **Enter the details.** Choose the **Role** and enter the user's email and name.
5. **Send the invite.** <span class="sg-d">Click **Invite**.</span><span class="sg-p">Tap **Send invitation**.</span> The user receives an email with an invite code that is valid for 24 hours.

</div>
<script type="application/json" class="sg-data">
{"screens": [
  {"nav": "Users", "title": "Users", "body": [{"t": "text", "text": "Manage your users.", "muted": true}, {"t": "tabs", "items": ["Device Users", "Team Members"], "on": 0}, {"t": "field", "placeholder": "Search by name or email"}, {"t": "buttons", "items": [{"label": "Add user", "primary": true}]}], "phone": {"title": "Manage", "body": [{"t": "text", "text": "People & permissions", "muted": true}, {"t": "rows", "items": [{"label": "Users", "hl": true}, {"label": "Roles"}]}, {"t": "text", "text": "Workspace", "muted": true}, {"t": "rows", "items": [{"label": "Organizations"}]}]}},
  {"nav": "Users", "title": "Users", "body": [{"t": "text", "text": "Manage your users.", "muted": true}, {"t": "tabs", "items": ["Device Users", "Team Members"], "on": 0, "hl": 1}, {"t": "field", "placeholder": "Search by name or email"}, {"t": "buttons", "items": [{"label": "Add user", "primary": true}]}], "phone": {"crumb": "Manage", "body": [{"t": "tabs", "items": ["Device Users", "Team Members"], "on": 0, "hl": 1}, {"t": "field", "placeholder": "Search name or email"}, {"t": "buttons", "items": [{"label": "Add user", "primary": true}]}]}},
  {"nav": "Users", "title": "Users", "body": [{"t": "text", "text": "Manage your users.", "muted": true}, {"t": "tabs", "items": ["Device Users", "Team Members"], "on": 1}, {"t": "field", "placeholder": "Search by name or email"}, {"t": "buttons", "items": [{"label": "Add team member", "primary": true, "hl": true}]}], "phone": {"crumb": "Manage", "body": [{"t": "tabs", "items": ["Device Users", "Team Members"], "on": 1}, {"t": "field", "placeholder": "Search name or email"}, {"t": "buttons", "items": [{"label": "Add team member", "primary": true, "hl": true}]}]}},
  {"nav": "Users", "title": "Users", "body": [{"t": "text", "text": "Manage your users.", "muted": true}, {"t": "tabs", "items": ["Device Users", "Team Members"], "on": 1}, {"t": "field", "placeholder": "Search by name or email"}, {"t": "buttons", "items": [{"label": "Add team member", "primary": true}]}], "dialog": {"title": "Invite a team member", "body": [{"t": "select", "label": "Role", "value": "GUEST"}, {"t": "field", "placeholder": "Email", "value": "colleague@example.com", "hl": true}, {"t": "field", "placeholder": "First name"}, {"t": "field", "placeholder": "Last name"}], "actions": [{"label": "Cancel"}, {"label": "Invite", "primary": true}]}, "phone": {"crumb": "Users", "title": "Invite team member", "dialog": null, "body": [{"t": "field", "placeholder": "Email", "value": "colleague@example.com", "hl": true}, {"t": "field", "placeholder": "First name"}, {"t": "field", "placeholder": "Last name"}, {"t": "rows", "items": [{"label": "Role", "value": "GUEST"}]}, {"t": "buttons", "items": [{"label": "Send invitation", "primary": true}]}]}},
  {"nav": "Users", "title": "Users", "body": [{"t": "text", "text": "Manage your users.", "muted": true}, {"t": "tabs", "items": ["Device Users", "Team Members"], "on": 1}, {"t": "field", "placeholder": "Search by name or email"}, {"t": "buttons", "items": [{"label": "Add team member", "primary": true}]}], "dialog": {"title": "Invite a team member", "body": [{"t": "select", "label": "Role", "value": "GUEST"}, {"t": "field", "placeholder": "Email", "value": "colleague@example.com"}, {"t": "field", "placeholder": "First name"}, {"t": "field", "placeholder": "Last name"}], "actions": [{"label": "Cancel"}, {"label": "Invite", "primary": true, "hl": true}]}, "phone": {"crumb": "Users", "title": "Invite team member", "dialog": null, "body": [{"t": "field", "placeholder": "Email", "value": "colleague@example.com"}, {"t": "field", "placeholder": "First name"}, {"t": "field", "placeholder": "Last name"}, {"t": "rows", "items": [{"label": "Role", "value": "GUEST"}]}, {"t": "buttons", "items": [{"label": "Send invitation", "primary": true, "hl": true}]}]}}
]}
</script>

Using Scurid Server and App you can create and invite users in your organization to work with you.

### Pre-requisites
Ensure that you have successfully installed and configured Scurid Server and App.

## Creating and inviting a user

The steps are in the guide at the top of this page. Before you start, open Scurid App and login with your passphrase created during the onboarding process.

![onboarding process](../img/v23-0-2/login.png)

![onboarding process](../img/v26-1-3/users-team-dark.png#only-dark) ![onboarding process](../img/v26-1-3/users-team-light.png#only-light)

![onboarding process](../img/v26-1-3/user-invite-team-dark.png#only-dark) ![onboarding process](../img/v26-1-3/user-invite-team-light.png#only-light)

If the user does not complete the invitation within 24 hours, send the invite again by filling in the invite form.

## Accepting an invite
1. Download the app from [Downloads](https://scurid.com/downloads)
2. Launch the app and toggle to `Sign in`
3. Click on ![Accept your invitation](../img/v23-0-2/scurid-launch.png)
4. Enter the server and port your were invited to and click on `Next`. ![Accept your invitation](../img/v23-0-2/existing-server-info.png)
5. Complete the form, including the invite code you received in your email and click on `Next`. ![Accept your invitation](../img/v23-0-2/accept-user-invite-form.png)
6. Once done, app will reload to show the login page. Click on `Sign in` and login with your email and password you just created. ![Accept your invitation](../img/v23-0-2/invited-user-login.png)

<div class="sg" markdown>

## Add a Device User

Enroll a device user with facial biometrics. The user completes the enrollment with Trust Stamp, which sets up how the user is authenticated.

1. **Open Device Users.** <span class="sg-d">In the **Settings** menu, click **Users** and stay on the **Device Users** tab.</span><span class="sg-p">On the **Manage** tab, tap **Users**.</span>
2. **Add a user.** <span class="sg-d">Click</span><span class="sg-p">Tap</span> **Add user**.
3. **Choose facial biometric.** <span class="sg-d">Select **With Facial Biometric**.</span><span class="sg-p">Tap **Facial biometric enrollment**.</span>
4. **Enter the details.** Fill in the user's email, first name, last name and organization name. <span class="sg-d">Click **Enroll**.</span><span class="sg-p">Tap **Send enrollment link**.</span>
5. **Invite is sent.** The App confirms that the invite was sent. The user receives an email with a link that is valid for 24 hours.
6. **Trust Stamp enrollment.** The user opens the link and completes the Trust Stamp enrollment in a browser. The user then appears in the list of Device Users.

</div>
<script type="application/json" class="sg-data">
{"screens": [
  {"nav": "Users", "title": "Users", "body": [{"t": "text", "text": "Manage your users.", "muted": true}, {"t": "tabs", "items": ["Device Users", "Team Members"], "on": 0}, {"t": "field", "placeholder": "Search by name or email"}, {"t": "buttons", "items": [{"label": "Add user", "primary": true}]}], "phone": {"title": "Manage", "body": [{"t": "text", "text": "People & permissions", "muted": true}, {"t": "rows", "items": [{"label": "Users", "hl": true}, {"label": "Roles"}]}, {"t": "text", "text": "Workspace", "muted": true}, {"t": "rows", "items": [{"label": "Organizations"}]}]}},
  {"nav": "Users", "title": "Users", "body": [{"t": "text", "text": "Manage your users.", "muted": true}, {"t": "tabs", "items": ["Device Users", "Team Members"], "on": 0}, {"t": "field", "placeholder": "Search by name or email"}, {"t": "buttons", "items": [{"label": "Add user", "primary": true, "hl": true}]}], "phone": {"crumb": "Manage", "body": [{"t": "tabs", "items": ["Device Users", "Team Members"], "on": 0}, {"t": "field", "placeholder": "Search name or email"}, {"t": "buttons", "items": [{"label": "Add user", "primary": true, "hl": true}]}]}},
  {"nav": "Users", "title": "Users", "body": [{"t": "text", "text": "Manage your users.", "muted": true}, {"t": "tabs", "items": ["Device Users", "Team Members"], "on": 0}, {"t": "field", "placeholder": "Search by name or email"}, {"t": "buttons", "items": [{"label": "Add user", "primary": true}]}], "dialog": {"title": "Add a new Device User", "body": [{"t": "rows", "items": [{"label": "With Facial Biometric", "hl": true}, {"label": "With Username and Password"}]}]}, "phone": {"crumb": "Manage", "dialog": null, "body": [{"t": "tabs", "items": ["Device Users", "Team Members"], "on": 0}, {"t": "rows", "items": [{"label": "Facial biometric enrollment", "hl": true}, {"label": "Username & password"}]}]}},
  {"nav": "Users", "title": "Users", "body": [{"t": "text", "text": "Manage your users.", "muted": true}, {"t": "tabs", "items": ["Device Users", "Team Members"], "on": 0}, {"t": "field", "placeholder": "Search by name or email"}, {"t": "buttons", "items": [{"label": "Add user", "primary": true}]}], "dialog": {"title": "Invite a new Device User", "body": [{"t": "field", "value": "operator@example.com", "placeholder": "Email"}, {"t": "field", "value": "Sam", "placeholder": "First name"}, {"t": "field", "value": "Lee", "placeholder": "Last name"}, {"t": "field", "value": "Assembly floor", "placeholder": "Organization Name"}], "actions": [{"label": "Cancel"}, {"label": "Enroll", "primary": true, "hl": true}]}, "phone": {"crumb": "Users", "title": "Facial biometric enrollment", "dialog": null, "body": [{"t": "field", "value": "operator@example.com", "placeholder": "Email"}, {"t": "field", "value": "Sam", "placeholder": "First name"}, {"t": "field", "value": "Lee", "placeholder": "Last name"}, {"t": "field", "value": "Assembly floor", "placeholder": "Organization name"}, {"t": "buttons", "items": [{"label": "Send enrollment link", "primary": true, "hl": true}]}]}},
  {"nav": "Users", "title": "Users", "body": [{"t": "text", "text": "Manage your users.", "muted": true}, {"t": "tabs", "items": ["Device Users", "Team Members"], "on": 0}, {"t": "field", "placeholder": "Search by name or email"}, {"t": "buttons", "items": [{"label": "Add user", "primary": true}]}], "dialog": {"title": "Invite Sent!", "body": [{"t": "text", "text": "operator@example.com has been invited successfully, and an email notification will be sent.", "hl": true}]}, "phone": {"crumb": "Users", "title": "Facial biometric enrollment", "dialog": null, "body": [{"t": "text", "text": "Enrollment link sent", "hl": true}]}},
  {"nav": "Users", "title": "Users", "body": [{"t": "tabs", "items": ["Device Users", "Team Members"], "on": 0}, {"t": "text", "text": "Active 1", "muted": true}, {"t": "rows", "chevron": false, "items": [{"label": "Sam Lee", "value": "operator@example.com", "hl": true}]}], "phone": {"crumb": "Manage", "body": [{"t": "tabs", "items": ["Device Users", "Team Members"], "on": 0}, {"t": "rows", "items": [{"label": "Sam Lee", "value": "operator@example.com", "hl": true}]}]}}
]}
</script>

### Add a Device User with Biometrics

The steps in the App are in the guide above. Before you start, open Scurid App and login with your passphrase created during the onboarding process.

Video: a full demo of biometric authentication with the Scurid Appliance.

<div class="scurid-embed">
<iframe src="https://www.youtube-nocookie.com/embed/CWp6hvJYSiU" title="End to end demo of Biometrics Authentication with Scurid Appliance" loading="lazy" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

![device user registration](../img/v23-0-2/login.png)

![device user registration](../img/v26-1-3/users-device-dark.png#only-dark) ![device user registration](../img/v26-1-3/users-device-light.png#only-light)

![device user registration](../img/v26-1-3/user-add-options-dark.png#only-dark) ![device user registration](../img/v26-1-3/user-add-options-light.png#only-light)

![device user registration](../img/v26-1-3/user-add-biometric-dark.png#only-dark) ![device user registration](../img/v26-1-3/user-add-biometric-light.png#only-light)

The user then completes the Trust Stamp enrollment:

1. An invite will be delivered on the provided email. ![device user registration](../img/v26-1-2/devuserfifteen.png).
2. Go to the link provided in the email and click on `Continue` . ![device user registration](../img/v26-1-2/devusersixteen.png).
3. Accept the terms and conditions by clicking on `Accept`. ![device user registration](../img/v26-1-2/devuserseventeen.png).
4. Grant web camera access. ![device user registration](../img/v26-1-2/devusereighteen.png).
5. Allow the portal to capture the user's facial biometrics. ![device user registration](../img/v26-1-2/devusertwenty.png).
6. A confirmation message will be provided. ![device user registration](../img/v26-1-2/devusertwentyone.png).
7. The user shall now appear in the list of Device Users.

### Add a Device User with Username and Password
1. Open Scurid App and login with your passphrase created during the onboarding process. ![onboarding process](../img/v23-0-2/login.png)
2. Click on `Settings` then `Users` and stay on the **Device Users** tab. ![onboarding process](../img/v26-1-3/users-device-dark.png#only-dark) ![onboarding process](../img/v26-1-3/users-device-light.png#only-light)
3. Click on `Add user` button, a pop up box will appear.
4. Select `With Username and Password`. ![device user registration](../img/v26-1-3/user-add-options-dark.png#only-dark) ![device user registration](../img/v26-1-3/user-add-options-light.png#only-light)
5. Fill in the user's email, first name, last name, username and password and click on `Enroll` ![device user registration](../img/v26-1-3/user-add-credentials-dark.png#only-dark) ![device user registration](../img/v26-1-3/user-add-credentials-light.png#only-light)
6. A confirmation message will appear and the user is enrolled. ![device user registration](../img/v26-1-2/devuserfour.png)
7. The newly added user can be seen in the list. ![device user registration](../img/v26-1-2/devuserfive.png)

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