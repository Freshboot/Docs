---
title: "Extra hosts"
---

# Extra hosts

At the end of this page a second server runs machines for your Freshboot. You open tests in the same web app, and each machine starts on a host that has the system and room for it.

The new host needs Docker and [KVM](/install/kvm/). It calls your server, so you open no ports on it. Your server has to be reachable from the new host, best over [HTTPS](/install/https/).

## Add one

1. Sign in as an admin and open Systems.
2. Under Hosts, click the add button.
3. Give it a name and check the address of your server. It has to be one the new host can reach.
4. Click "Create the command".
5. Run the command on the new host. "Use Docker Compose instead" shows the same as a compose file.

The command looks like this, with the version of your server in the image name. The code works once, for an hour.

```bash
docker run -d --name freshboot-host --restart unless-stopped \
  --device /dev/kvm --stop-timeout 15 -v freshboot-host-data:/data \
  -e FRESHBOOT_MODE=host \
  -e FRESHBOOT_SERVER=https://freshboot.example.com \
  -e FRESHBOOT_JOIN_CODE=the-code-from-the-page \
  ghcr.io/freshboot/freshboot:0.1.0
```

The page changes to "The host is connected" when it arrives. After that the host keeps its own key in its volume, and the code is no longer needed.

![The Add a host page with the finished command](/img/shots/add-host-light.webp#light)
![The Add a host page with the finished command](/img/shots/add-host-dark.webp#dark)

![The Systems page with two connected hosts and their memory use](/img/shots/hosts-light.webp#light)
![The Systems page with two connected hosts and their memory use](/img/shots/hosts-dark.webp#dark)

## Build systems on it

A new host has no systems. Built systems are not copied between hosts, so build each one you want on the new host, from the Systems page.

## Certificates and plain HTTP

If your server has a certificate that no known authority signed, the command carries its fingerprint, and the host accepts that certificate and no other. Plain HTTP needs the switch "Allow plain HTTP". Then others on the way can read everything and take over the host, so only use it on a network you trust.

## Rename, pause, limit or remove

The menu of a host on the Systems page renames it, limits its memory, turns it off for new machines or removes it. Removing ends its connection at once. It keeps what it built, and a new code lets it in again as a new host.

A host that loses the server keeps its machines open for 10 minutes and then closes them.

To run no machines on the main server at all, start it with `FRESHBOOT_MODE=server`.
