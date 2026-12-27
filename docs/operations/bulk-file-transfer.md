---
hide:
  - navigation
  - toc
---

<div class="sg" markdown>

# Send files to many agents

Transfer a local folder to several agents in one step.

1. **Open File Transfer.** In the App, go to **Data > File Transfer**.
2. **Choose the folder.** Next to **File location**, click **Browse** and choose the folder to send. You can also type the path.
3. **Enter the download path.** In **Download path on agent**, enter the path on the device where the agent saves the files.
4. **Set the switches.** Set **Automatic path creation** and **File persistence**. Both are off by default.
5. **Select the agents.** Under **Select Agents for Bulk Transfer:**, select the checkbox of each agent that receives the files.
6. **Start the transfer.** Click **Start Bulk File Transfer**. An **Upload queued** card appears with a 3 second countdown, then the App uploads the folder.
7. **Read the result.** When the transfer ends, a dialog shows **Transfer Complete** or **Transfer Finished with Errors**. Click **Ok**.

</div>
<script type="application/json" class="sg-data">
{"phone": false, "screens": [
  {"nav": "File Transfer", "title": "File Transfer", "body": [
    {"t": "field", "placeholder": "File location"},
    {"t": "field", "placeholder": "Download path on agent"},
    {"t": "switch", "label": "Automatic path creation", "on": false},
    {"t": "switch", "label": "File persistence", "on": false}]},
  {"nav": "File Transfer", "title": "File Transfer", "body": [
    {"t": "field", "placeholder": "File location"},
    {"t": "buttons", "items": [{"label": "Browse", "hl": true}]},
    {"t": "field", "placeholder": "Download path on agent"}]},
  {"nav": "File Transfer", "title": "File Transfer", "body": [
    {"t": "field", "label": "File location", "value": "/home/operator/packages"},
    {"t": "field", "label": "Download path on agent", "value": "/opt/scurid/packages", "hl": true},
    {"t": "switch", "label": "Automatic path creation", "on": false},
    {"t": "switch", "label": "File persistence", "on": false}]},
  {"nav": "File Transfer", "title": "File Transfer", "body": [
    {"t": "field", "label": "File location", "value": "/home/operator/packages"},
    {"t": "field", "label": "Download path on agent", "value": "/opt/scurid/packages"},
    {"t": "switch", "label": "Automatic path creation", "on": true, "hl": true},
    {"t": "switch", "label": "File persistence", "on": false}]},
  {"nav": "File Transfer", "title": "File Transfer", "body": [
    {"t": "text", "text": "Select Agents for Bulk Transfer:"},
    {"t": "field", "placeholder": "Search for agent via DID or name"},
    {"t": "check", "label": "Line 01 Rover", "on": true, "hl": true},
    {"t": "check", "label": "Inspection arm", "on": true},
    {"t": "check", "label": "Ground station", "on": false}]},
  {"nav": "File Transfer", "title": "File Transfer", "body": [
    {"t": "text", "text": "Select Agents for Bulk Transfer:"},
    {"t": "check", "label": "Line 01 Rover", "on": true},
    {"t": "check", "label": "Inspection arm", "on": true},
    {"t": "check", "label": "Ground station", "on": false},
    {"t": "buttons", "items": [{"label": "Start Bulk File Transfer", "primary": true, "hl": true}]}]},
  {"nav": "File Transfer", "title": "File Transfer", "body": [
    {"t": "text", "text": "Select Agents for Bulk Transfer:"},
    {"t": "check", "label": "Line 01 Rover", "on": true},
    {"t": "check", "label": "Inspection arm", "on": true},
    {"t": "check", "label": "Ground station", "on": false}],
   "dialog": {"title": "Transfer Complete", "body": [
     {"t": "text", "text": "Successfully uploaded files to 2 agent(s)."}],
    "actions": [{"label": "Ok", "hl": true}]}}
]}
</script>

Each selected agent downloads the same files to the same path on its device.

To send files to one agent, or to learn how file synchronization works, see [File management](../app/file_management.md).

## Before you begin

- The files are in one folder on the computer that runs the Scurid App.
- The folder contains only files. A folder with subfolders is refused. To send subfolders, compress them into an archive first.
- The folder contains at least one file that is not empty.
- You know the path on the devices where the files go.

!!! warning "The transfer changes each agent's file settings"
    The download path, **Automatic path creation** and **File persistence** you choose here replace the file settings saved for every agent you select.

## Choose the folder and download path

The steps are in the guide at the top of this page.

Both fields are required.

## Automatic path creation and file persistence

Two switches control how the agents handle the files. Both are off by default.

| Switch | When on | When off |
|---|---|---|
| **Automatic path creation** | The agent creates the download path if it does not exist. | The download path must already exist on the device. |
| **File persistence** | The files stay on the server and the agent keeps the download path in sync with them. If a file is deleted on the device, the agent downloads it again. | The agent downloads each file once. The server deletes the file after a successful download. |

For devices on unreliable networks, turn on **File persistence**.

## Select agents

The steps are in the guide at the top of this page.

To narrow the list under **Select Agents for Bulk Transfer:**, type a name or DID in **Search for agent via DID or name**.

Each row shows the agent name, its DID, when it was approved and its **Current download path on agent**. The most recently approved agents are listed first.

## Follow the transfer

The steps are in the guide at the top of this page.

After you click **Start Bulk File Transfer**, an **Upload queued** card appears with a 3 second countdown. It shows the number of devices and the **Per-device payload**, which is the total size of the folder.

To stop before anything is sent, click **Cancel** on the card.

After the countdown, the App uploads the folder for one agent after the other. The form is locked until the last upload ends.

When the transfer ends, you see one of these dialogs:

| Dialog | Meaning |
|---|---|
| **Transfer Complete** | The files were uploaded for every selected agent. |
| **Transfer Finished with Errors** | At least one agent failed. The dialog shows how many agents succeeded, how many failed and the first error. |

Every failed upload is also written to the App log with the agent DID and the error. To read it, go to **Logs > App**.

The dialog reports the upload from the App to the server. Each agent downloads the files afterwards, when it next synchronizes with the server.

## Troubleshooting

| Message | What to do |
|---|---|
| **No Agents Selected** | Select at least one agent. |
| **Missing Details** | Fill in both **File location** and **Download path on agent**. |
| **Subfolders Not Supported** | Choose a folder that contains only files, or compress the subfolders into an archive. |
| **No Files Found** | The folder is empty, or all its files are empty. |
| **Unable To Read Files** | Check that the path in **File location** exists and that you can read it. |
| **Invalid Selection** | You chose a file. Choose a folder. |
