# Scurid Appliance

!!! warning "Beta"
    Available in v26.1.3 beta builds. Details can change before general availability.

The Scurid Appliance is a hardened Linux image with the Edge Agent built in.

Use it when you want a device that runs the Edge Agent out of the box, instead of installing the agent on your own operating system. The appliance connects to your Scurid Server like any other agent: it creates its identity on first start and waits for [approval](../devices/approve-devices.md).

## Supported hardware

| Hardware | Notes |
|---|---|
| LattePanda Delta 3 | x86-64 single-board computer |
| Raspberry Pi Compute Module 5 | eMMC model on the Compute Module 5 IO Board. Needs at least 16 GB of storage. Booting from USB or NVMe is not supported |

## What is included

**Edge Agent**

- The Edge Agent runs as a system service. It starts when the appliance boots and restarts if it stops.
- The agent's identity, keys and downloaded files are kept on a separate data partition, in `/data/edgeagent/store` and `/data/edgeagent/pkg`. They are kept when the operating system is updated or rolled back.
- The agent's settings are in `/var/lib/scuridedgeagent/edgeagent.conf`. Each setting maps to an [agent flag](../agent/flags.md), for example `SPA_ADDR` to `-spaaddr`. The agent restarts when you change the file.

Set `SPA_ADDR` to the address of your Scurid Server before you put the appliance into service:

```shell
SPA_ADDR="scurid.example.com:443"
```

**Network**

- Ethernet, Wi-Fi and cellular modem support.
- A firewall that drops all incoming connections. The appliance only opens outgoing connections, so [SSH to the device](../app/ssh.md) from the Scurid App works without an open inbound port.

**Security**

| | LattePanda Delta 3 | Raspberry Pi Compute Module 5 |
|---|---|---|
| Signed boot | The boot image is signed for UEFI Secure Boot | The boot image and the kernel image are signed. The kernel image is verified on every boot |
| Signed updates | The boot image in each update is signed | The update bundle is signed and verified before installation |
| Data partition | Not encrypted | Encrypted (LUKS2, AES-XTS) |

!!! note
    In the beta, the encryption key of the data partition is not held in a hardware security module or TPM. On the Compute Module 5, enforcing the firmware signature needs additional provisioning of the device.

**Device monitoring**

- The LattePanda Delta 3 image includes [Autonomous Edge](../operations/device-monitoring.md).

## Updates

The appliance has two copies of the operating system, slot A and slot B. One is active and the other is spare.

1. An update is written to the spare slot. The running system is not changed.
2. The appliance restarts into the updated slot.
3. If the updated slot starts correctly, it becomes the active slot. On the Compute Module 5, if it does not start, the appliance falls back to the previous slot.

The data partition is not touched by an update, so the agent keeps its identity.

| | LattePanda Delta 3 | Raspberry Pi Compute Module 5 |
|---|---|---|
| Update tool | `systemd-sysupdate` | RAUC |
| Check the current version | `cat /etc/os-release` | `cat /etc/os-release` |
| Check the slots | `bootctl status` | `rauc status` |

In the beta, operating system updates are started by hand on the device.

## Request an appliance

Tell us about your machines and your setup at [scurid.com/request-appliance](https://www.scurid.com/request-appliance). We get back to you about the right appliance configuration.
