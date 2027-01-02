---
hide:
  - navigation
  - toc
---

<div class="sg" markdown>

# Roles

Create a custom role and set what its users can read, write, update and delete.

1. **Open Roles.** Navigate to **Roles** in the **Settings** menu.
2. **Open the list.** Click the **Roles** dropdown.
3. **Name the role.** Type a name in the **Add a new role** field at the bottom of the list.
4. **Add it.** Click the **+** button next to the field.
5. **Select the role.** In the **Roles** dropdown, select the new role.
6. **Set the access rights.** Under **Devices**, **Data**, **Logs** and **Settings**, select **Read**, **Write**, **Update** or **Delete** as needed.

</div>
<script type="application/json" class="sg-data">
{"phone": false, "screens": [
  {"nav": "Roles", "title": "Roles", "body": [
    {"t": "text", "text": "Manage your user roles.", "muted": true},
    {"t": "select", "label": "Roles", "value": "ADMINISTRATOR"},
    {"t": "text", "text": "Devices"},
    {"t": "check", "label": "Read", "on": true},
    {"t": "check", "label": "Write", "on": true}]},
  {"nav": "Roles", "title": "Roles", "body": [
    {"t": "text", "text": "Manage your user roles.", "muted": true},
    {"t": "select", "label": "Roles", "value": "ADMINISTRATOR", "hl": true},
    {"t": "text", "text": "Devices"},
    {"t": "check", "label": "Read", "on": true},
    {"t": "check", "label": "Write", "on": true}]},
  {"nav": "Roles", "title": "Roles", "body": [
    {"t": "text", "text": "Roles", "muted": true},
    {"t": "rows", "chevron": false, "items": [
      {"label": "ADMINISTRATOR", "bold": true},
      {"label": "GUEST"},
      {"label": "STANDARD"}]},
    {"t": "field", "value": "MY CUSTOM ROLE", "placeholder": "Add a new role", "hl": true},
    {"t": "buttons", "items": [{"label": "+"}]}]},
  {"nav": "Roles", "title": "Roles", "body": [
    {"t": "text", "text": "Roles", "muted": true},
    {"t": "rows", "chevron": false, "items": [
      {"label": "ADMINISTRATOR", "bold": true},
      {"label": "GUEST"},
      {"label": "STANDARD"}]},
    {"t": "field", "value": "MY CUSTOM ROLE", "placeholder": "Add a new role"},
    {"t": "buttons", "items": [{"label": "+", "hl": true}]}]},
  {"nav": "Roles", "title": "Roles", "body": [
    {"t": "text", "text": "Roles", "muted": true},
    {"t": "rows", "chevron": false, "items": [
      {"label": "ADMINISTRATOR", "bold": true},
      {"label": "GUEST"},
      {"label": "MY CUSTOM ROLE", "hl": true},
      {"label": "STANDARD"}]},
    {"t": "field", "placeholder": "Add a new role"}]},
  {"nav": "Roles", "title": "Roles", "body": [
    {"t": "select", "label": "Roles", "value": "MY CUSTOM ROLE"},
    {"t": "text", "text": "Devices"},
    {"t": "check", "label": "Read", "on": true},
    {"t": "check", "label": "Write", "on": true, "hl": true},
    {"t": "check", "label": "Update", "on": false},
    {"t": "check", "label": "Delete", "on": false}]}
]}
</script>

## Default roles

1. Log in to the Scurid App.
2. Navigate to **Roles** in the **Settings** menu.
3. View the default roles and their permissions.  
   ![default roles](../img/v26-1-3/roles-default-dark.png#only-dark) ![default roles](../img/v26-1-3/roles-default-light.png#only-light)

## Creating a New Role

The steps are in the guide at the top of this page.

![add new role](../img/v26-1-3/roles-dropdown-dark.png#only-dark) ![add new role](../img/v26-1-3/roles-dropdown-light.png#only-light)

A new role starts with **Read** selected for **Devices**, **Data**, **Logs** and **Settings**. Each change to an access right is saved when you make it.

!!! info
    
    Default roles cannot be deleted.


## Deleting a Role
1. Select the role you want to delete from the dropdown.
2. Click the **Delete Role** button.  
   ![delete role](../img/v26-1-3/roles-custom-dark.png#only-dark) ![delete role](../img/v26-1-3/roles-custom-light.png#only-light)
3. Click **Confirm**.
