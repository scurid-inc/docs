# Send files to many agents

Transfer a local folder to several agents in one step. Each selected agent downloads the same files to the same path on its device.

To send files to one agent, or to learn how file synchronization works, see [File management](../app/file_management.md).

## Before you begin

- The files are in one folder on the computer that runs the Scurid App.
- The folder contains only files. A folder with subfolders is refused. To send subfolders, compress them into an archive first.
- The folder contains at least one file that is not empty.
- You know the path on the devices where the files go.

!!! warning "The transfer changes each agent's file settings"
    The download path, **Automatic path creation** and **File persistence** you choose here replace the file settings saved for every agent you select.

## Choose the folder and download path

1. In the App, go to **Data > File Transfer**.
2. Next to **File location**, click **Browse** and choose the folder to send. You can also type the path.
3. In **Download path on agent**, enter the path on the device where the agent saves the files.

Both fields are required.

## Automatic path creation and file persistence

Two switches control how the agents handle the files. Both are off by default.

| Switch | When on | When off |
|---|---|---|
| **Automatic path creation** | The agent creates the download path if it does not exist. | The download path must already exist on the device. |
| **File persistence** | The files stay on the server and the agent keeps the download path in sync with them. If a file is deleted on the device, the agent downloads it again. | The agent downloads each file once. The server deletes the file after a successful download. |

For devices on unreliable networks, turn on **File persistence**.

## Select agents

1. Under **Select Agents for Bulk Transfer:**, find the agents. To narrow the list, type a name or DID in **Search for agent via DID or name**.
2. Select the checkbox of each agent that receives the files.

Each row shows the agent name, its DID, when it was approved and its **Current download path on agent**. The most recently approved agents are listed first.

## Follow the transfer

1. Click **Start Bulk File Transfer**.

    An **Upload queued** card appears with a 3 second countdown. It shows the number of devices and the **Per-device payload**, which is the total size of the folder.

2. To stop before anything is sent, click **Cancel** on the card.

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
