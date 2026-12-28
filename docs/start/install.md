---
title: "Install Freshboot"
---

# Install Freshboot

At the end of this page Freshboot runs on your server and you have the first account.

## Before you start

You need Docker on a Linux server with `/dev/kvm`. Check it:

```bash
ls -l /dev/kvm
```

If the file is missing, read [KVM](/install/kvm/) first. 16 GB of memory and 100 GB of free disk are a good start.

## With Compose

Save this as `compose.yaml`:

```yaml
services:
  freshboot:
    image: ghcr.io/freshboot/freshboot:latest
    container_name: freshboot
    restart: unless-stopped
    ports:
      - "8400:8400"
    volumes:
      - freshboot-data:/data
    devices:
      - /dev/kvm
    stop_grace_period: 15s

volumes:
  freshboot-data:
```

Start it:

```bash
docker compose up -d
```

## With docker run

The same without a file:

```bash
docker run -d --name freshboot --restart unless-stopped \
  -p 8400:8400 -v freshboot-data:/data --device /dev/kvm \
  --stop-timeout 15 ghcr.io/freshboot/freshboot:latest
```

## Make the first account

Open `http://your-server:8400`. Choose a user name and a password of at least 10 characters. This account is the admin.

Do this right away. Until there is an account, whoever opens the page first becomes the admin.

Next, Freshboot checks your server and asks which systems to build. You can pick them now or later.

<!-- picture: the welcome page "Set up your first system" with the server checks above the list of systems -->

## Use HTTPS

Plain HTTP on port 8400 is enough to try it. Sound, smooth video and the clipboard need [HTTPS](/install/https/).

## Next

[Run your first test](/start/first-test/).

Later, you can [add more servers](/install/extra-hosts/) and [update Freshboot](/install/updating/).
