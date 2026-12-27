---
hide:
  - navigation
  - toc
---

<div class="sg" markdown>

# Install the Scurid Edge Agent

Install the Edge Agent on a device, point it at your Scurid Server and approve it in the App.

1. **Find the agent.** After the agent has started on the device, go to **Agents** in the Scurid App and select **Pending**. The agent is listed under the name you passed in `-name`.
2. **Open the agent.** <span class="sg-d">Click</span><span class="sg-p">Tap</span> the agent to open it.
3. **Approve the agent.** <span class="sg-d">Click **Approve**.</span><span class="sg-p">Tap **Agent actions**, then **Approve**.</span>

</div>
<script type="application/json" class="sg-data">
{"screens": [
  {"nav": "Agents", "title": "Agents", "body": [
    {"t": "chips", "items": ["Approved: 3", "Pending: 1", "Revoked: 0"], "on": 0, "hl": 1},
    {"t": "cards", "items": [
      {"name": "Line 01 Rover", "sub": "Assembly floor"},
      {"name": "Inspection arm", "sub": "Assembly floor"},
      {"name": "Ground station", "sub": "Test site"}]}],
   "phone": {"body": [
    {"t": "chips", "items": ["Pending 1", "Approved 3"], "on": 1, "hl": 0},
    {"t": "cards", "items": [
      {"name": "Line 01 Rover", "sub": "0x7b3E90aC…41f2D · Approved"},
      {"name": "Inspection arm", "sub": "0x4c1D07e2…9aE25 · Approved"}]}]}},
  {"nav": "Agents", "title": "Agents", "body": [
    {"t": "chips", "items": ["Approved: 3", "Pending: 1", "Revoked: 0"], "on": 1},
    {"t": "cards", "items": [
      {"name": "gateway01", "sub": "No organisation", "hl": true}]}],
   "phone": {"body": [
    {"t": "chips", "items": ["Pending 1", "Approved 3"], "on": 0},
    {"t": "cards", "items": [
      {"name": "gateway01", "sub": "0xA93d52F0…6b0C8 · Pending", "hl": true}]}]}},
  {"nav": "Agents", "crumb": "Agents", "title": "gateway01", "status": "Pending", "body": [
    {"t": "buttons", "items": [{"label": "Approve", "primary": true, "hl": true}]},
    {"t": "tabs", "items": ["Overview", "General info", "Context"], "on": 0}],
   "phone": {"crumb": "Agents   /   gateway01", "title": "Agent actions", "status": "", "body": [
    {"t": "rows", "chevron": false, "items": [{"label": "Approve", "hl": true}]}]}}
]}
</script>

The guide above shows the last part, which you do in the App. Before that, install and start the agent on the device with the steps below.

## Before you begin

- You need the address and port of your Scurid Server, for example `scurid.example.com:443`.
- The device must be able to open outbound connections to the server. See [Ports](../reference/ports.md).
- You need access to the Scurid App to approve the agent after it starts.

## Supported platforms

The Edge Agent is a single self-contained binary. Builds are produced for these operating systems and architectures:

| Operating system | Architectures |
|---|---|
| Linux | `amd64`, `386`, `arm64`, `arm7`, `arm6`, `arm5`, `ppc64`, `ppc64le`, `mips64`, `mips64le` |
| macOS | `amd64`, `arm64` |
| Windows | `amd64`, `386` |
| FreeBSD | `amd64`, `arm7`, `arm6`, `arm5` |
| NetBSD | `amd64`, `arm7`, `arm6`, `arm5` |
| OpenBSD | `amd64` |
| DragonFly BSD | `amd64` |

The binary is named after its target, for example `scuridedgeagent-linux-arm64` or `scuridedgeagent-windows-amd64.exe`. For Linux `amd64` there is also a statically linked build, `scuridedgeagent-linux-amd64-static`.

Over-the-air updates are designed for Linux, macOS and Windows.

## Download the agent

1. Go to [Getting Started](https://www.scurid.com/get-started) on the Scurid website.
2. Download the Edge Agent build that matches your device's operating system and architecture.
3. Copy the binary to the device.

By downloading Scurid software you agree to the [Service Agreement](https://www.scurid.com/service-agreement).

## Run the binary

1. On Linux and macOS, make the binary executable.

    ```shell
    chmod +x scuridedgeagent-linux-arm64
    ```

2. Start the agent and pass your server address with `-spaaddr`.

    === "Linux"

        ```shell
        ./scuridedgeagent-linux-arm64 -spaaddr scurid.example.com:443 -name gateway01
        ```

    === "macOS"

        ```shell
        ./scuridedgeagent-darwin-arm64 -spaaddr scurid.example.com:443 -name gateway01
        ```

    === "Windows"

        ```powershell
        .\scuridedgeagent-windows-amd64.exe -spaaddr scurid.example.com:443 -name gateway01
        ```

3. Keep the terminal open. The agent stops when you close it, unless you run it as a service.

In the default mode, `-mode auto`, the upgrade manager that runs next to the agent starts the agent again if it stops unexpectedly, for example after a crash. An agent that you stop yourself is not started again. This does not apply on Windows.

These are the flags you are most likely to set. See [Agent flags](../agent/flags.md) for the rest.

| Flag | Default | Description |
|---|---|---|
| `-spaaddr` | `localhost:443` | Address and port of the Scurid Server. |
| `-name` | empty | Name shown for the agent in the App. If you leave it empty, the server assigns one. |
| `-store` | `./store` | Directory where the agent keeps its identity, keys and configuration. |
| `-pkg` | `./pkg/` | Directory for downloaded files and update packages. |
| `-log` | `./log` | Directory for log files. |
| `-syncrate` | `10s` | How often the agent checks in with the server. |
| `-port` | `:4040` | Port of the agent's local API. |
| `-address` | `localhost` | Address the local API listens on. |

!!! warning "Keep the store directory"
    The store directory holds the agent's identity. The agent reuses it on every start. If you delete or replace it, the device loses its identity. Back it up with the device, and do not delete key files to force a new registration.

Relative paths are resolved from the directory you start the agent in. Only one agent can run against a store directory at a time. A second agent started with the same `-store` exits.

The agent verifies the server's TLS certificate, and the certificate must name the host you pass in `-spaaddr`. The `-insecure-platform-tls` flag turns this check off. Use it for testing only.

## Install as a service (.deb and systemd)

The agent does not need a service manager, but on a device that must survive reboots you can wrap it in one. The steps below set it up as a systemd service on Linux.

1. Copy the binary to `/usr/bin/scuridedgeagent`.

    ```shell
    sudo install -m 0755 scuridedgeagent-linux-arm64 /usr/bin/scuridedgeagent
    ```

2. Create a user and the directories for the agent's data.

    ```shell
    sudo useradd --system --no-create-home --home /var/lib/scuridedgeagent --shell /usr/sbin/nologin scurid
    sudo mkdir -p /var/lib/scuridedgeagent /var/log/scuridedgeagent
    sudo chown -R scurid:scurid /var/lib/scuridedgeagent /var/log/scuridedgeagent
    sudo chmod -R 750 /var/lib/scuridedgeagent /var/log/scuridedgeagent
    ```

3. Create `/lib/systemd/system/scuridedgeagent.service`. Replace the server address and name with your own. Use absolute paths.

    ```ini
    [Unit]
    Description=Scurid Edge Agent
    After=network.target

    [Service]
    ExecStart=/usr/bin/scuridedgeagent \
      -spaaddr scurid.example.com:443 \
      -name gateway01 \
      -store /var/lib/scuridedgeagent/store \
      -pkg /var/lib/scuridedgeagent/pkg/ \
      -log /var/log/scuridedgeagent \
      -syncrate 10s
    Restart=always
    RestartSec=5s
    User=scurid
    Group=scurid
    WorkingDirectory=/var/lib/scuridedgeagent/

    [Install]
    WantedBy=multi-user.target
    ```

4. Enable and start the service.

    ```shell
    sudo systemctl daemon-reload
    sudo systemctl enable scuridedgeagent
    sudo systemctl start scuridedgeagent
    ```

5. Check that it is running.

    ```shell
    systemctl status scuridedgeagent
    ```

!!! note "Draft"
    Installing from a `.deb` package is being written.

## Run in Docker

You can run the agent in a container built from the Linux binary you downloaded.

1. Put the binary and this `Dockerfile` in the same directory. Change the binary name to match your download.

    ```dockerfile
    FROM debian:bookworm-slim

    RUN apt-get update && apt-get install -y --no-install-recommends ca-certificates && rm -rf /var/lib/apt/lists/*

    COPY scuridedgeagent-linux-amd64 /usr/local/bin/scuridedgeagent
    RUN chmod +x /usr/local/bin/scuridedgeagent

    ENTRYPOINT ["/usr/local/bin/scuridedgeagent"]
    ```

2. Build the image.

    ```shell
    docker build -t scuridedgeagent .
    ```

3. Start a container. Keep the store, package and log directories on a volume so the agent keeps its identity when the container is replaced.

    ```shell
    docker run -d --name scuridedgeagent --restart unless-stopped \
      -v scurid-agent:/runtime \
      scuridedgeagent \
      -spaaddr scurid.example.com:443 \
      -name gateway01 \
      -store /runtime/store \
      -pkg /runtime/pkg \
      -log /runtime/log
    ```

Use one volume per container. Two agents cannot share a store directory.

To reach the agent's local API from another container, also pass `-address 0.0.0.0` so the API listens on all interfaces inside the container.

## Verify the agent is running

1. Look at the agent's output or the files in its log directory. At startup the agent logs its build details and a line that starts with `Runtime flags:` listing the values it is running with.
2. Check that the store directory now contains `config.yaml`. The agent writes its identity there on first start.
3. Approve the agent in the Scurid App. The steps are in the guide at the top of this page.

After approval the agent moves to the **Approved** list. See [Approve, revoke and re-verify devices](approve-devices.md).

If the agent does not appear, check that the device can reach the address in `-spaaddr` and that the server certificate names that host. On each start the agent tries to register up to ten times, waiting one `-syncrate` interval between attempts. Restart it after you fix the connection. It registers again with the same identity.

## Upgrade the agent

You can roll out new agent versions from the App. See [Over-the-air updates](../operations/ota-updates.md).

Whichever way you upgrade, keep the same `-store` directory. The new version starts with the identity saved there, so the agent stays approved.

!!! note "Draft"
    Replacing the binary by hand is being written.

## See also

- [Agent flags](../agent/flags.md)
- [Create and register an identity](../zero-trusttotrustedIdentityforyourIoTDevice.md)
- [Onboard devices automatically](../app/autonomousDeviceOnboarding.md)
- [View an agent's runtime flags](runtime-flags.md)
