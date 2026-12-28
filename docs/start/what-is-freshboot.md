---
title: "What Freshboot is"
slug: /intro
---

# What Freshboot is

Freshboot is a free, self hosted web app for testing your app on brand new computers and phones. You give it your app and pick systems. Clean Windows, Linux and Android machines open in your browser, install the app and open it. You use them like real computers. When you close them, everything on them is gone, and the screenshots, videos and logs stay.

![A test with Windows 11, Ubuntu 26.04 and an Android phone side by side, the same app open on all three](/img/shots/wall-light.webp#light)
![A test with Windows 11, Ubuntu 26.04 and an Android phone side by side, the same app open on all three](/img/shots/wall-dark.webp#dark)

## What you can do with it

- Check that your installer works on a computer that never saw your app
- See your app on Windows, three Linux desktops and Android phones and tablets side by side
- Send a link so someone else can watch or use a machine with your build
- Open every pull request from CI and fail the job when the app does not open
- Let an AI agent test the app through MCP

## The systems

| System                                 | Desktop or version |
| -------------------------------------- | ------------------ |
| [Windows 11](/systems/windows/)        | Windows 11 Pro     |
| [Debian 13](/systems/linux/)           | Xfce               |
| [Ubuntu 26.04](/systems/linux/)        | GNOME              |
| [Fedora 45](/systems/linux/)           | KDE Plasma         |
| [Android 16 and 17](/systems/android/) | Phone and tablet   |

There is no macOS and no iPhone or iPad.

## How fast it is

Each system is built once on your server, started, and saved while it runs. A machine is a copy of that saved state. On a warm server a Windows or Linux machine shows its desktop and takes input in under a second from the click. A phone does that too when one is kept ready, and takes some seconds when not. The first open of a system that nobody used for a long time is slower.

## What it is not

- A remote desktop for your own computers. [Termix](https://termix.site) does that.
- A place for machines that run for days. A machine closes after a time limit.
- A malware lab. It is built to test software you want to run.

## What you need

A Linux server with a processor from Intel or AMD that offers KVM, and Docker. A virtual server works when it has nested virtualization. See [KVM](/install/kvm/) for how to check, and how much memory and disk it takes.

Freshboot is open source under Apache 2.0. It has no paid tier and no cloud part, and it sends no telemetry.

## Next

[Install it](/start/install/), then run [your first test](/start/first-test/).
