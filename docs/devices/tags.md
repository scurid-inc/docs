---
hide:
  - navigation
  - toc
---

<div class="sg" markdown>

# Organize identities with tags

Create tags and assign them to identities so you can find and group devices.

1. **Open an identity.** Go to **Identities** and open any identity.
2. **Open the tag menu.** Click the tag icon. Its tooltip is **Add tag**. Then select **Create Tag**.
3. **Name the tag.** In the **Create New Tag** dialog, type the tag name. To create several tags at once, separate them with commas, for example `warehouse,line3`.
4. **Create the tag.** Click **Create tag**.

</div>
<script type="application/json" class="sg-data">
{"phone": false, "screens": [
  {"nav": "Identities", "title": "Identities", "body": [
    {"t": "chips", "items": ["Approved: 3", "Pending: 0", "Rejected: 0"], "on": 0},
    {"t": "cards", "items": [
      {"name": "rover-camera", "sub": "did:scurid:0x3F2a91c7…b81D4", "hl": true},
      {"name": "rover-imu", "sub": "did:scurid:0x8Ac40d1E…7c2F9"},
      {"name": "arm-gripper", "sub": "did:scurid:0xB05e7f33…e64A1"}]}]},
  {"nav": "Identities", "crumb": "Identities", "title": "rover-camera", "status": "Approved", "body": [
    {"t": "rows", "chevron": false, "items": [{"label": "Create Tag", "hl": true}, {"label": "Assign Tags"}]},
    {"t": "tabs", "items": ["General info", "Context", "Additional info"], "on": 0}]},
  {"nav": "Identities", "crumb": "Identities", "title": "rover-camera", "status": "Approved", "body": [
    {"t": "tabs", "items": ["General info", "Context", "Additional info"], "on": 0},
    {"t": "rows", "chevron": false, "items": [
      {"label": "Device Identity", "value": "did:scurid:0x3F2a91c7…b81D4"},
      {"label": "Tags", "value": "0 Tags found"}]}],
   "dialog": {"title": "Create New Tag", "body": [
      {"t": "field", "placeholder": "Tags are separated by ','", "value": "warehouse,line3", "hl": true}],
    "actions": [{"label": "Cancel"}, {"label": "Create tag", "primary": true}]}},
  {"nav": "Identities", "crumb": "Identities", "title": "rover-camera", "status": "Approved", "body": [
    {"t": "tabs", "items": ["General info", "Context", "Additional info"], "on": 0},
    {"t": "rows", "chevron": false, "items": [
      {"label": "Device Identity", "value": "did:scurid:0x3F2a91c7…b81D4"},
      {"label": "Tags", "value": "0 Tags found"}]}],
   "dialog": {"title": "Create New Tag", "body": [
      {"t": "field", "placeholder": "Tags are separated by ','", "value": "warehouse,line3"}],
    "actions": [{"label": "Cancel"}, {"label": "Create tag", "primary": true, "hl": true}]}}
]}
</script>

A tag is a short label such as `warehouse` or `line3`. Tags are shared across the server: once a tag exists, you can assign it to any identity. An identity can have several tags.

## Create a tag

The steps are in the guide at the top of this page.

Use letters and digits only, with no spaces inside a name. If a name contains any other character, the dialog shows "Only alphanumeric characters and comma are allowed".

Creating a tag does not assign it. The tag is now available to assign to this or any other identity.

## Assign a tag to an identity

1. Go to **Identities** and open the identity.
2. Click the tag icon, then select **Assign Tags**.
3. In the **Assign Tags** dialog, select one or more tags from the list. Tags the identity already has are preselected.
4. Click **Assign tags**.

The assigned tags are listed in the **Tags** row on the identity's **General info** tab. An identity with no tags shows "0 Tags found".

## Find identities by tag

1. Go to **Identities**.
2. Select the status you want to search: **Approved**, **Pending** or **Rejected**.
3. Type the tag name in the search box, labelled **Search identities by name or tag**.

The list shows identities that have that tag, together with identities whose name contains the text you typed. Type the complete tag name. A partial tag name does not match.

## Delete a tag

To remove a tag from an identity:

1. Go to **Identities** and open the identity.
2. On the **General info** tab, find the tag in the **Tags** row.
3. Click the delete icon on the tag. Its tooltip is **Delete**.

The tag is removed from this identity only. Other identities keep it, and it stays available in the **Assign Tags** dialog.

The App does not delete a tag from the server.
