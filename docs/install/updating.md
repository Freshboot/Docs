---
title: "Updating"
---

# Updating

How to move to a new version of Freshboot. Your apps, results, accounts and built systems stay.

Updating closes the open machines. Screenshots and recordings are saved first.

## Steps

Read the [release notes](https://github.com/Freshboot/Freshboot/releases), and make a [backup](/run/backup/) of the database if you may want to go back.

With Compose:

```bash
docker compose pull
docker compose up -d
```

With `docker run`, pull the image, remove the container and run the same command as before. The volume keeps your data.

```bash
docker pull ghcr.io/freshboot/freshboot:latest
docker rm -f freshboot
docker run -d --name freshboot --restart unless-stopped \
  -p 8400:8400 -v freshboot-data:/data --device /dev/kvm \
  --stop-timeout 15 ghcr.io/freshboot/freshboot:latest
```

Add the options you added yourself the first time.

To stay on one version, put the version in place of `latest`, like `ghcr.io/freshboot/freshboot:0.1.0`, and change it when you want to update.

## After the update

A saved system only fits the QEMU and the helper it was saved with. So each host saves its built systems again, one after the other, without installing anything again. This takes a few minutes per system. A machine you open in that time waits.

The new helper is put into the built systems this way. To get new versions of Linux, Windows or the apps in a system, [rebuild it](/systems/rebuild/).

## Extra hosts

A host has to run the same version as the server. Under Systems, Hosts, an older host shows the command that updates it. Run it on that host.

## Going back

An older Freshboot does not start with a database from a newer one. To go back, restore the database from before the update.

## Check a release

Every release is signed by the workflow that built it, so you can check that a file or an image really comes from there. You need the [GitHub command line tool](https://cli.github.com/), signed in.

For the image:

```bash
gh attestation verify oci://ghcr.io/freshboot/freshboot:0.1.0 --repo Freshboot/Freshboot
```

For a file from the [releases page](https://github.com/Freshboot/Freshboot/releases), in the folder you saved it to:

```bash
gh attestation verify freshboot-linux-amd64 --repo Freshboot/Freshboot
sha256sum -c SHA256SUMS --ignore-missing
```

The second command needs the `SHA256SUMS` file of the same release next to it.
