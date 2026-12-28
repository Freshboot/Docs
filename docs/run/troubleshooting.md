---
title: "Troubleshooting"
---

# Troubleshooting

Find the message you see. `docker exec freshboot freshboot-host check` shows what the server is missing, and `docker logs freshboot` shows what happened.

## Installing

| Message                                                                                                                     | What to do                                                                                        |
| --------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| `error gathering device information while adding custom device "/dev/kvm": no such file or directory`                       | Docker found no KVM. See [KVM](/install/kvm/).                                                    |
| "There is no /dev/kvm. Start the container with --device /dev/kvm, or load the kvm module of Linux"                         | Add the device to your compose file or run command, or load the module.                           |
| "Freshboot may not use /dev/kvm. With rootless Docker or Podman, the user who runs the container needs the right to use it" | Give that user access to `/dev/kvm`, see [Docker](/install/docker/).                              |
| "Virtualization is off. Turn on VT-x or AMD-V in the firmware settings of the server"                                       | Turn it on in the BIOS.                                                                           |
| "This server is a virtual machine and may not run machines itself. Turn on nested virtualization for it"                    | See [KVM](/install/kvm/).                                                                         |
| "KVM is there but can't be used, maybe another program like VirtualBox has it"                                              | Stop the other hypervisor.                                                                        |
| "/data is inside the container. Everything in it is lost with the container, so put it on a volume"                         | Add a volume for `/data`.                                                                         |
| "Another Freshboot server already uses /data/db"                                                                            | Two containers share one volume. Give each its own.                                               |
| "The database was made by a newer Freshboot"                                                                                | You went back to an older version. Update, or restore the database from [a backup](/run/backup/). |

## Signing in and HTTPS

| Message                             | What to do                                                                                          |
| ----------------------------------- | --------------------------------------------------------------------------------------------------- |
| "Another website may not do this"   | Your proxy changes the `Host` header, or the public address is wrong. See [HTTPS](/install/https/). |
| "Sound and smooth video need HTTPS" | Put Freshboot behind [HTTPS](/install/https/).                                                      |

## Building systems

| Message                                                                     | What to do                                                                                                      |
| --------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| "Building needs 45 GB of free disk space, 12 GB are free"                   | Free up disk, or use a bigger one for `/data`.                                                                  |
| "The download is damaged: it does not have the checksum of its publisher"   | Build again. If it keeps happening, something between your server and the publisher changes files.              |
| "... The evaluation did not work either: ... You can use your own ISO file" | Microsoft refused both downloads, which happens from some networks. Get the ISO yourself and pick "My own ISO". |
| The build failed                                                            | The system page shows the step and the log. "Try again" starts it again. The system you had before still works. |

## Opening machines

| Message                                                               | What to do                                                                                                                   |
| --------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| "The host is full. It opens when a machine closes"                    | The host has no room. Close a machine, or add [an extra host](/install/extra-hosts/).                                        |
| "The host has no free memory. It opens when a machine closes"         | Same, for memory.                                                                                                            |
| "You have as many machines open as you may. It opens when one closes" | The limit per person, see [limits](/run/limits/).                                                                            |
| "No connected host has this system"                                   | Build it on a connected host, or check that the host is connected under Systems.                                             |
| "The host is getting this system ready"                               | After a build or an update the host saves the system first. It takes a few minutes.                                          |
| Windows machines are slow                                             | On a virtual server, check the clock as in [KVM](/install/kvm/#windows-is-slow-in-a-virtual-machine). Put `/data` on an SSD. |

## Apps

| Message                                | What to do                                                                                              |
| -------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| "Install failed" or "App did not open" | Open "See what happened" for the lines of the log, or the Logs tab. See [the states](/use/installing/). |
| The installer waits for a click        | Pick "Let me do it", or set installer options.                                                          |
| A link is refused                      | Links to private addresses are refused unless an admin allows them under Settings, Network defaults.    |

## Still stuck

Under Settings, Server, "Download diagnostics" gives a file for a bug report, with names, addresses and secrets taken out. Look through it, then [open an issue](https://github.com/Freshboot/Freshboot/issues/new/choose). Security problems go through a [private report](https://github.com/Freshboot/.github/blob/main/SECURITY.md).
