---
hide:
  - navigation
  - toc
---

<div class="sg" markdown>

# Download files on the device

Stage files for an approved identity in the Scurid App, so that the device can download them through the Scurid Edge Agent.

1. **Open the identity.** Log into the app and open the approved identity in **Identities**.
2. **Open the upload dialog.** Click the upload icon, **Upload files**, in the identity's header.
3. **Choose the folder.** In **Upload file to agent**, click **Browse** and choose the folder. All files at this location are uploaded.
4. **Upload the files.** Click **Upload**. An **Uploaded** dialog confirms that the files are staged.

</div>
<script type="application/json" class="sg-data">
{"phone": false, "screens": [
  {"nav": "Identities", "title": "Identities", "body": [
    {"t": "chips", "items": ["Approved: 3", "Pending: 0", "Rejected: 0"], "on": 0},
    {"t": "cards", "items": [
      {"name": "Line 01 Rover", "hl": true},
      {"name": "Inspection arm"},
      {"name": "Ground station"}]}]},
  {"nav": "Identities", "crumb": "Identities", "title": "Line 01 Rover", "status": "Approved", "body": [
    {"t": "buttons", "items": [{"label": "Upload files", "hl": true}]},
    {"t": "tabs", "items": ["General info", "Context", "Additional info"], "on": 0},
    {"t": "rows", "chevron": false, "items": [
      {"label": "Agent Version", "value": "v26.1.3.0"},
      {"label": "Device Package Path", "value": "unknown"}]}]},
  {"nav": "Identities", "crumb": "Identities", "title": "Line 01 Rover", "status": "Approved", "body": [
    {"t": "buttons", "items": [{"label": "Upload files"}]},
    {"t": "tabs", "items": ["General info", "Context", "Additional info"], "on": 0}],
   "dialog": {"title": "Upload file to agent", "body": [
     {"t": "field", "placeholder": "File location"},
     {"t": "buttons", "items": [{"label": "Browse", "hl": true}]},
     {"t": "text", "text": "* All files at this location will be uploaded", "muted": true}],
    "actions": [{"label": "Upload", "primary": true}]}},
  {"nav": "Identities", "crumb": "Identities", "title": "Line 01 Rover", "status": "Approved", "body": [
    {"t": "buttons", "items": [{"label": "Upload files"}]},
    {"t": "tabs", "items": ["General info", "Context", "Additional info"], "on": 0}],
   "dialog": {"title": "Upload file to agent", "body": [
     {"t": "field", "label": "File location", "value": "/home/operator/packages/"},
     {"t": "text", "text": "* All files at this location will be uploaded", "muted": true}],
    "actions": [{"label": "Upload", "primary": true, "hl": true}]}}
]}
</script>

Scurid platform enables you to deliver files to your IoT edge devices, with specific identity context. Allowing you to manage and transfer different configurations bound to specific identity, even on same device! This brings unique capabilities for your devices in scenarios where devices are shared as a service with variety of end users. Scurid Edge Agent handles this separate configurations and downloads automatically.

### Pre-requisite
1. Scurid Agent on the device must be running
2. Identity for which packages are being downloaded must be already approved.  

## Step 1 :  Stage the files via Scurid App
The steps are in the guide at the top of this page.

![approved identity](img/v26-1-3/identity-general-dark.png#only-dark){ width=800 } ![approved identity](img/v26-1-3/identity-general-light.png#only-light){ width=800 }

The upload icon is shown for approved identities only. The **General info** tab of the identity shows its **Device Package Path**.

## Step 2 :  Getting authorized token
1. Scurid edge agent exposes `DownloadFiles` API endpoint, which will download any content from the server
2. To download contents endpoint expects `authorized token`,  `identity` & `path` which is optional. If no path is provided then the contents will be downloaded at default location defined via `-pkg` flag

=== "DownloadFiles"

    === "go"
        ```golang
        // getting the token
        conn, err := grpc.Dial(127.0.0.1:4040, grpc.WithInsecure()) // this is a local only call, because agent is running locally on the hardware
	        if err != nil {
		    panic(err)
	    }
        
	    c := scuridEdgeAgentAPI.NewScuridEdgeAgentAPIClient(conn)

        // invoke call to Scurid backend to authenticate and get the token
	    t, err := c.GetToken(context.Background(), &scuridEdgeAgentAPI.GetTokenReq{Username: "did:scurid:0xb1d528b05950687e7ba77F5E6607055E3825A1A3"})
	    if err != nil {
		    log.Errorln(err)
		    return
        }

	    ctx := context.Background()

        // adding token to download the content
	    metadata.AppendToOutgoingContext(ctx, "authorization", t.GetToken())
	    res, err := c.DownloadFiles(ctx, &scuridEdgeAgentAPI.DownloadFilesReq{
		    Identity: did,
		    Path:     downloadPath,
        })

        ```
    === "JavaScript"
        ```javascript
        const path = require('path');
        const PROTO_PATH = path.resolve(__dirname, './lib/edgeagent.proto');
        const caller = require('grpc-caller');
        const client = caller('127.0.0.1:4040', PROTO_PATH, 'ScuridEdgeAgentAPI')
        const CREATE_INDENTITY_RESPONSE = { did: 'did:scurid:0xb1d528b05950687e7ba77F5E6607055E3825A1A3' };

        (async function () {
        const data = { username: CREATE_INDENTITY_RESPONSE.did };
        
        const downloadFilesReq = { identity: CREATE_INDENTITY_RESPONSE.did };
        client.downloadFiles(downloadFilesReq, (downloadFilesErr, downloadFilesRes) => {
        if (downloadFilesErr) console.error(downloadFilesErr)
        console.log(`downloadFilesRes:`, downloadFilesRes);
            });
        })();

        ```