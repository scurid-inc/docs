# Organize identities with tags

Create tags and assign them to identities so you can find and group devices.

A tag is a short label such as `warehouse` or `line3`. Tags are shared across the server: once a tag exists, you can assign it to any identity. An identity can have several tags.

## Create a tag

1. Go to **Identities** and open any identity.
2. Click the tag icon. Its tooltip is **Add tag**.
3. Select **Create Tag**.
4. In the **Create New Tag** dialog, type the tag name. To create several tags at once, separate them with commas, for example `warehouse,line3`.
5. Click **Create tag**.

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
