---
hide:
  - navigation
  - toc
---

<div class="sg" markdown>

# Collect logs from an agent

Have an agent upload its log files to the server, then search and read them in the App.

1. **Open the agent.** In the App, go to **Agents** and open the agent.
2. **Open the Logs tab.** Open the **Logs** tab.
3. **Enable log upload.** Turn on **Enable log uploads**.

</div>
<script type="application/json" class="sg-data">
{"phone": false, "screens": [
  {"nav": "Agents", "title": "Agents", "body": [
    {"t": "chips", "items": ["Approved: 3", "Pending: 0", "Revoked: 0"], "on": 0},
    {"t": "cards", "items": [
      {"name": "Line 01 Rover", "sub": "Assembly floor", "hl": true},
      {"name": "Inspection arm", "sub": "Assembly floor"},
      {"name": "Ground station", "sub": "Test site"}]}]},
  {"nav": "Agents", "crumb": "Agents", "title": "Line 01 Rover", "status": "Approved", "body": [
    {"t": "tabs", "items": ["Overview", "General info", "Logs", "Files"], "on": 0, "hl": 2}]},
  {"nav": "Agents", "crumb": "Agents", "title": "Line 01 Rover", "status": "Approved", "body": [
    {"t": "tabs", "items": ["Overview", "General info", "Logs", "Files"], "on": 2},
    {"t": "switch", "label": "Enable log uploads", "on": true, "hl": true},
    {"t": "switch", "label": "Delete logs after upload", "on": false},
    {"t": "field", "label": "Log count", "value": "50"}]}
]}
</script>

You can also request the most recent lines from a running agent without waiting for the next upload.

## Before you begin

- The agent is approved and connected to the server.
- The agent writes its logs to a folder. The default is `./log`. To change it, start the agent with `-log`.

## Enable log upload

The steps are in the guide at the top of this page.

The agent applies the setting the next time it synchronizes with the server, and then starts an upload.

### What the agent uploads

- The agent uploads log files that it has finished writing, oldest first. It skips the newest file, because it is still writing to it. That file is uploaded after the agent starts a newer one.
- In `-mode auto`, the upgrade manager writes its own log file next to the agent's. It holds the download and install steps of an over-the-air update. The agent does not upload it while the upgrade manager is still writing it. After an update, the whole file is uploaded once the new agent has started.
- The first time, the agent uploads the 2 most recent finished files and ignores older ones. To change the number, start the agent with `-loguploadbacktrack`.
- After that, the agent uploads again every 6 hours. To change the interval, start the agent with `-loguploadinterval`.
- The agent skips an upload when the device is busy: CPU or memory usage is at 80% or more, or an SSH session, a file download or a signing operation is in progress. It tries again at the next interval.

### Agent flags

| Flag | Default | Description |
|---|---|---|
| `-logupload` | `false` | Keeps log upload on, whatever is set in the App. |
| `-loguploadinterval` | `6h` | Time between uploads. |
| `-loguploadbacktrack` | `2` | Number of earlier log files to upload the first time. With `0`, no earlier files are uploaded. |

```shell
./<binary name> -spaaddr scurid.example.com:443 -loguploadinterval 1h -loguploadbacktrack 5
```

For all agent flags, see [Agent flags](../agent/flags.md).

## Request the latest logs

Use this to read what a running agent logged most recently, including lines from the file it is still writing.

1. On the **Logs** tab, find **Download logs**.
2. In **Log count**, enter the number of lines, from 1 to 100. The default is 50.
3. Click the download icon, **Download latest logs**.

A **Success** message confirms that the request was sent. The list refreshes after 10 seconds.

If you see **Failed**, check that the agent is connected and try again.

## Search and read log lines

1. Under **Time Period**, choose **24h**, **7d** or **30d**. The default is the last 24 hours.
2. To filter, type in **Search logs by specific log or log file name**.
3. Click an entry to expand it and read its lines. Each entry shows its **Event Time** in UTC.
4. For a long entry, click **Load more** to read further lines.

To reload the list, click the refresh icon, **Refresh logs**.

If the list shows **No logs found for this agent.**, the agent has not uploaded logs in the selected time period.

## Delete logs after upload

To free disk space on the device, the agent can delete each log file after it has uploaded it.

1. On the **Logs** tab, turn on **Delete logs after upload**.

The agent applies the setting the next time it synchronizes with the server. It deletes only files that it has uploaded. It keeps the file it is still writing to, and the older files that were left out of the first upload.

## Related

- [App and identity logs](../app/logs.md)
