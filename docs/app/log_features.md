---
hide:
  - navigation
  - toc
---

<div class="sg" markdown>

# Search and filter logs

Filter the App log by level and time range, and search it.

1. **Open the App log.** Launch the app, and in the **Logs** menu on the left, click **App**.
2. **Choose a log level.** In **Sort by Type**, choose a log level: **All**, **Info**, **Warn**, **Debug**, **Trace** or **Error**.
3. **Adjust the time range.** The log is filtered to a moving 7 day window. Click **Edit time** to adjust it.
4. **Search the log.** Type in **Search for log message** to search with free text.

</div>
<script type="application/json" class="sg-data">
{"phone": false, "screens": [
  {"nav": "App", "title": "App", "body": [{"t": "buttons", "items": [{"label": "Edit time  2026-12-19 - 2026-12-26  (UTC)"}]}, {"t": "select", "label": "Sort by Type", "value": "All"}, {"t": "table", "mono": false, "head": ["Type", "Date", "Message"], "rows": [["Info", "2026-12-26 09:40:12 UTC", "Agent connected"], ["Warn", "2026-12-26 09:38:51 UTC", "Connection restored"]]}]},
  {"nav": "App", "title": "App", "body": [{"t": "buttons", "items": [{"label": "Edit time  2026-12-19 - 2026-12-26  (UTC)"}]}, {"t": "select", "label": "Sort by Type", "value": "Error", "hl": true}, {"t": "table", "mono": false, "head": ["Type", "Date", "Message"], "rows": [["Error", "2026-12-26 09:38:02 UTC", "Connection lost"]]}]},
  {"nav": "App", "title": "App", "body": [{"t": "buttons", "items": [{"label": "Edit time  2026-12-19 - 2026-12-26  (UTC)", "hl": true}]}, {"t": "select", "label": "Sort by Type", "value": "All"}, {"t": "table", "mono": false, "head": ["Type", "Date", "Message"], "rows": [["Info", "2026-12-26 09:40:12 UTC", "Agent connected"], ["Warn", "2026-12-26 09:38:51 UTC", "Connection restored"]]}]},
  {"nav": "App", "title": "App", "body": [{"t": "buttons", "items": [{"label": "Edit time  2026-12-19 - 2026-12-26  (UTC)"}]}, {"t": "field", "value": "connection", "hl": true}, {"t": "table", "mono": false, "head": ["Type", "Date", "Message"], "rows": [["Warn", "2026-12-26 09:38:51 UTC", "Connection restored"], ["Error", "2026-12-26 09:38:02 UTC", "Connection lost"]]}]}
]}
</script>

Like any other application, logging is an essential part within Scurid. It is also given special attention when it comes to logging critical operations on the identity, e.g. approving, rejecting, etc. an identity  

Logs are delivered right within the app and are stored in the Scurid Backend. In addition to logging critical operations, they are also signed and can be verified on demand to prevent any kind of tampering.

Logs are divided into two major categories :

* Application (App) log, which is essentially set of operational records of the Scurid Platform App application
* Identity log, which is specifically recorded as user or as backend automates the identity workflow processing


## Access App Logs

The steps are in the guide at the top of this page.

The Logs menu on the left:

![Logs](../img/v26-1-3/logs-menu-dark.png#only-dark) ![Logs](../img/v26-1-3/logs-menu-light.png#only-light)

The **App** log:

![AppLogs](../img/v26-1-3/app-log-dark.png#only-dark) ![AppLogs](../img/v26-1-3/app-log-light.png#only-light)

App Logs are categorized under following log levels:

![LogLevels](../img/v26-1-3/app-log-levels-dark.png#only-dark) ![LogLevels](../img/v26-1-3/app-log-levels-light.png#only-light)

Log are automatically filtered with moving 7 day window which can be adjusted from the datetime widget:

![widget](../img/v26-1-3/log-edit-time-dark.png#only-dark) ![widget](../img/v26-1-3/log-edit-time-light.png#only-light)

Search with free text search bar:

![search](../img/v26-1-3/log-search-dark.png#only-dark) ![search](../img/v26-1-3/log-search-light.png#only-light)

## Access Identity Logs 
1. Click on the Identity option under Logs menu to list identity logs from the last 14 days ![IdentityLog](../img/v26-1-3/identity-log-dark.png#only-dark) ![IdentityLog](../img/v26-1-3/identity-log-light.png#only-light)
2. Identity log contains all the identity workflow action performed on the identity. Each of these actions are signed using the Platform identity, which is the unique identity bound to each customer's deployment of Scurid backend. Search through the log using ![SearchBox](../img/v26-1-3/identity-log-search-dark.png#only-dark) ![SearchBox](../img/v26-1-3/identity-log-search-light.png#only-light)
3. Each page shows 100 entries unless you choose a larger page size. View more by navigating to the next ![page](../img/v26-1-3/log-pagination-dark.png#only-dark) ![page](../img/v26-1-3/log-pagination-light.png#only-light) 