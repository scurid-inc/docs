# Command-line Flags
Flags to help you configure the agent at the startup. These flags can be set in the command line when starting the agent.

```shell
./<binary name> -spaaddr scurid.example.com:443 -store /var/lib/scurid/store -name line-3-gateway
```

Set boolean flags with `=`, for example `-logtofile=true`. Durations take a unit, for example `15s` or `6h`. Use absolute paths when the agent runs as a service; relative paths are resolved from the working directory.

Only one agent can run against a `-store` directory at a time. A second agent started with the same `-store` exits.

## Connection

| Flag                     | Type     | Default       | Description                                                                                                                                             |
|--------------------------|----------|---------------|---------------------------------------------------------------------------------------------------------------------------------------------------------|
| -spaaddr                 | string   | localhost:443 | The address of the Scurid Server, as `host:port`. The host must be a name or IP address in the server certificate.                                      |
| -syncrate                | duration | 10s           | Synchronization/heartbeat rate (e.g., 15s).                                                                                                             |
| -name                    | string   | ""            | The name of the agent. If not defined a custom name will be assigned by the server.                                                                     |
| -insecure-platform-tls   | bool     | false         | If true, the agent does not verify the server certificate on gRPC connections to the Scurid Server. See the warning below.                              |

!!! danger "Do not use `-insecure-platform-tls` in production"
    With `-insecure-platform-tls=true` the agent accepts any server certificate, so it cannot tell your Scurid Server from an impostor on the network. Leave it at `false`. If the agent cannot verify the server, add the host name or IP address you use in `-spaaddr` to the [server certificate](../reference/server-config.md) instead.

## Local API

| Flag     | Type   | Default   | Description                                                                                                         |
|----------|--------|-----------|---------------------------------------------------------------------------------------------------------------------|
| -port    | string | :4040     | The port on which the agent will listen.                                                                            |
| -address | string | localhost | The address for the agent on which it will listen.                                                                  |

## Storage

| Flag   | Type   | Default | Description                                                                                                                                                                                                                                                                                    |
|--------|--------|---------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| -store | string | ./store | Path where the device's keys/keystore and the agent's state will be stored. Keep this directory across restarts and updates; it holds the device identity.                                                                                                                                      |
| -pkg   | string | ./pkg/  | Path where the device package will be stored. This is the default path where files will be downloaded when using the DownloadFile API. Note: files that the agent downloads automatically (such as updates or configuration files) are stored in a separate path, not controlled by this flag. |

## Logs

| Flag                | Type     | Default | Description                                                                                                                                                                              |
|---------------------|----------|---------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| -log                | string   | ./log   | Folder where logs will be stored (created if missing).                                                                                                                                   |
| -logtofile          | bool     | false   | If true, logs will be written to file only.                                                                                                                                              |
| -logupload          | bool     | false   | If true, the agent uploads its logs to the Scurid Server regardless of the setting in the App. If false, the setting in the App decides. See [Agent logs](../operations/agent-logs.md). |
| -loguploadinterval  | duration | 6h      | The interval between log uploads.                                                                                                                                                        |
| -loguploadbacktrack | int      | 2       | The number of previous log files to upload when the agent starts. Must be zero or positive.                                                                                              |

## SSH

| Flag      | Type   | Default      | Description                                                                                  |
|-----------|--------|--------------|----------------------------------------------------------------------------------------------|
| -sshport  | int    | 2200         | Scurid server SSH port. If this port is changed on the server, it must also be updated here. |
| -localssh | string | localhost:22 | Local SSH address for the agent.                                                             |

## Mode and updates

These flags control how the agent applies [over-the-air updates](../operations/ota-updates.md).

| Flag            | Type   | Default                            | Description                                                                                                                                                                                                 |
|-----------------|--------|------------------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| -mode           | string | auto                               | Runtime mode. `auto` runs the agent and starts a separate upgrade manager process next to it. `agent` runs the agent only. `upgrade-manager` runs the upgrade manager only.                                 |
| -otainagent     | bool   | true                               | If true, the agent itself checks for and applies updates. Applies to `-mode agent`. In `auto` mode the agent sets this itself: off when the upgrade manager is running, on when it could not be started.   |
| -managedbin     | string | `<pkg>/managed/<binary name>`      | Path to the agent binary that updates replace and roll back.                                                                                                                                                |
| -agentpidfile   | string | `<store>/agent.pid`                | PID file of the running agent.                                                                                                                                                                              |
| -managerpidfile | string | `<store>/upgrade-manager.pid`      | PID file of the upgrade manager.                                                                                                                                                                            |

## Autonomous Edge

These flags set the starting state of [Autonomous Edge](../operations/device-monitoring.md) on the device. After the agent connects, the settings from the Scurid Server replace them.

| Flag          | Type   | Default | Description                                                         |
|---------------|--------|---------|---------------------------------------------------------------------|
| -enable_ae    | bool   | false   | If true, Autonomous Edge is enabled.                                |
| -retrain_ae   | bool   | false   | If true, Autonomous Edge is retrained.                              |
| -reset_ae     | bool   | false   | If true, Autonomous Edge is reset.                                  |
| -reset_method | string | None    | The reset method used when Autonomous Edge is reset.                |

## Site

Optional location of the device. The agent reports it to the Scurid Server with its connections.

| Flag            | Type   | Default | Description                                                              |
|-----------------|--------|---------|--------------------------------------------------------------------------|
| -site_name      | string | ""      | Name of the site where the device is installed.                          |
| -site_latitude  | float  | 0       | Latitude of the site, from -90 to 90.                                    |
| -site_longitude | float  | 0       | Longitude of the site, from -180 to 180.                                 |

The site is reported only when the latitude and longitude are in range and not both `0`.
