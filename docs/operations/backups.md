# Back up the server

The Scurid Server has two backup flags, `-bakloc` and `-backduration`. In the current release they have no effect: the server does not write scheduled backups of its store.

!!! warning "No scheduled backups in this release"
    Do not rely on `-bakloc` and `-backduration` to protect your data. Starting the server with them does not create backup files.

## What is backed up

Nothing is backed up automatically. The server keeps its data in a store on the machine it runs on and does not copy the store anywhere else.

## Backup location and interval

The server accepts these flags so that existing start commands keep working.

| Flag | Default | Description |
|---|---|---|
| `-bakloc` | `backup/` | Former backup directory. No effect. |
| `-backduration` | `24h` | Former interval between backups. No effect. |

For all server flags, see [Server flags](../server/flags.md).

## Restore

!!! note "Draft"
    This section is being written.
