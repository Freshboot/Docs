---
title: "Security"
---

# Security

What keeps machines away from your server and network, and what does not. Report a problem privately, as the [security policy](https://github.com/Freshboot/.github/blob/main/SECURITY.md) says.

## What a machine is walled off from

- Network. Every machine's traffic goes through a network stack in the host program. It can reach the internet and nothing else: not the server, not the host, not private or link local addresses, not cloud metadata and not other machines. Outgoing mail on port 25 is blocked and IPv6 is off. An admin can allow a private address.
- Processes. Every machine runs in QEMU or Google's emulator as its own user without rights, with a filter in the kernel that stops it from opening sockets, with limits and in a folder only it can read. No crash dump keeps its memory.
- Container. Freshboot never needs `--privileged`. It only needs `/dev/kvm`.
- Each other. Every machine is a copy of its own. Saved states are read only and nothing from one machine shows up in another.
- Links and keys. A shared link counts only for what it shows and only while it lasts. An API key can't do more than the person who made it.

Everything a machine sends, like logs, file names and screen data, is treated as hostile. It is checked for size and type and shown as plain text.

## What is not covered

- A bug in QEMU, KVM or the Android emulator could let an app break out to the host. Keep Freshboot updated and only give accounts to people you would trust on that server.
- The wall limits where a machine can connect, not how much bandwidth it uses.
- With split DNS, a machine can learn a private address that your name servers hand out, though it can't connect to it.
- A host shared by several people keeps the files of private builds in its cache. Don't upload private builds to a host that strangers can use.
- Debian publishes no signature for its cloud images, so a Debian build trusts the secure connection to cloud.debian.org. Ubuntu and Fedora downloads are checked against a signature, Windows and Android against a checksum built into Freshboot.
- `FRESHBOOT_DEV=1` turns off sign in. It is only for development on your own computer.

## Protect your server

- Make the first account right after the install.
- Use [HTTPS](/install/https/).
- Keep it updated, and [check what you download](/install/updating/#check-a-release).
- Turn on two step codes for admins.
- Don't run Freshboot on a server with things you can't afford to lose, if strangers can open machines on it.
