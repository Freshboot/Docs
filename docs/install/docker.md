---
title: "Docker"
---

# Docker

What the one image holds, what it needs from Docker and every setting it reads. To just install it, see [Install](/start/install/).

## The image

`ghcr.io/freshboot/freshboot` has the web app, the host program that runs machines, QEMU and ffmpeg. Machines need an amd64 server. The arm64 image only has the web app, which can run machines through [extra hosts](/install/extra-hosts/).

It listens on port 8400 and keeps everything in `/data`. Put `/data` on a volume or everything is lost with the container.

## Modes

| `FRESHBOOT_MODE` | What runs                                      |
| ---------------- | ---------------------------------------------- |
| `all`            | The web app and one host. This is the default  |
| `server`         | The web app alone. Machines run on extra hosts |
| `host`           | A host for a Freshboot somewhere else          |

## Rights

The container never needs `--privileged`. Machines need only `/dev/kvm`, and Docker's default security rules are fine. Do not add rights to it.

Inside, the web app runs as its own user without any rights, and every machine runs as its own user too.

Rootless Docker and rootless Podman work when the user who runs the container may use `/dev/kvm`. With Podman, put the user in the group `kvm` and add `--group-add keep-groups`. Rootless Docker has no such option, so the device itself has to be open to that user.

## Stop and restart

Give it up to 15 seconds to stop (`stop_grace_period: 15s`). It closes the open machines and saves their recordings first. Machines do not survive a restart.

The health check asks the web app and looks that the host runs:

```bash
docker inspect --format '{{.State.Health.Status}}' freshboot
docker logs freshboot
```

Each log line starts with who wrote it: `start`, `server` or `host`.

## Settings

Set these as environment variables. Most people need none. Limits, sharing and sign in are set in the app under Settings.

| Variable                      | Default                   | What                                                                       |
| ----------------------------- | ------------------------- | -------------------------------------------------------------------------- |
| `FRESHBOOT_MODE`              | `all`                     | `all`, `server` or `host`                                                  |
| `FRESHBOOT_PORT`              | `8400`                    | Port of the web app                                                        |
| `FRESHBOOT_BIND`              | `0.0.0.0`                 | Address the web app listens on                                             |
| `FRESHBOOT_DATA`              | `/data`                   | Folder for everything                                                      |
| `FRESHBOOT_TRUST_PROXY`       | none                      | Addresses and ranges of your [reverse proxy](/install/https/), with commas |
| `FRESHBOOT_MEMORY_MB`         | what is free              | The most memory all machines may claim                                     |
| `FRESHBOOT_SPARES`            | one per Android system    | Unused machines kept ready, like `android-17-phone=2`. 0 turns them off    |
| `FRESHBOOT_SERVER_LOST_AFTER` | `10m`                     | How long a host keeps machines open without the server                     |
| `FRESHBOOT_VIDEO_ENCODER`     | `software`                | `software` or `vaapi`                                                      |
| `FRESHBOOT_IMAGE`             | the image of this version | Image named in the commands for new hosts                                  |

For extra hosts there are also `FRESHBOOT_SERVER`, `FRESHBOOT_JOIN_CODE`, `FRESHBOOT_SERVER_FINGERPRINT` and `FRESHBOOT_ALLOW_HTTP`. The app writes them into the command for you.

## Commands inside the container

```bash
docker exec freshboot freshboot-host check
docker exec freshboot freshboot-server list-users
docker exec freshboot freshboot-server reset-password <user>
docker exec freshboot freshboot-server reset-codes <user>
docker exec freshboot freshboot-server allow-passwords
```

| Command                 | What                                                                                  |
| ----------------------- | ------------------------------------------------------------------------------------- |
| `freshboot-host check`  | Says if this server can run machines: KVM, processor, memory, disk, video and QEMU    |
| `list-users`            | Shows every account                                                                   |
| `reset-password <user>` | Prints a link to set a new password. It works once, for a day                         |
| `reset-codes <user>`    | Turns off the two step codes of an account                                            |
| `allow-passwords`       | Lets people sign in with a password again when you turned that off for single sign on |
