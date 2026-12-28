---
title: "Windows and its license"
---

# Windows and its license

What the Windows 11 system is, where it comes from and what you need to check before you use it.

## The license is your job

Freshboot never comes with Windows. Your server downloads it from Microsoft, or takes an ISO you give it. Windows is not activated, and Freshboot does nothing to activate it. Having a license that fits what you do with it is your job. Read [Microsoft's license terms](https://www.microsoft.com/en-us/useterms) before you build it. The app asks you to confirm that once.

## Three places it can come from

You pick one when you build, under "Where Windows comes from".

- Download from Microsoft. The normal Windows 11 ISO, the way a browser gets it, installed as Windows 11 Pro. Freshboot checks it against the checksum Microsoft publishes. If Microsoft refuses the download, the 90 day evaluation is used and the app says so.
- The 90 day evaluation. [Windows 11 Enterprise](https://www.microsoft.com/en-us/evalcenter/evaluate-windows-11-enterprise) for 90 days. Freshboot builds it again when 14 days are left.
- My own ISO. Upload one, or put it in the folder `iso` in the data folder of the host.

With the first and the last you can give a product key. It is only used for the setup.

## What you get

- Windows 11 with 4 cores and 4 GB of memory, or 8 GB
- The account `user` with the password `freshboot`, signed in
- Edge, the Store, Defender and SmartScreen, like on a new computer
- A new computer name in every machine

Not activated means Windows shows an "Activate Windows" note in the corner and locks some settings under Personalization. There is no time limit, except for the evaluation.

## How it differs from a new computer

These are set so that machines open fast and stay calm:

- Administrators get their rights without a User Account Control question. To test that question, open "Change User Account Control settings" in the machine and move the slider up.
- Automatic updates, scheduled tasks, sleep, the lock screen and tips are off. To look for updates in a machine, run `sc config UsoSvc start= demand` as an administrator first.
- Smart App Control is off.
- Until a restart, `whoami` and a few other places still show the computer name from before the machine opened.

SmartScreen works as usual. When you pick "Let me do it" for an app, the file is marked as downloaded, so SmartScreen asks like it would for your users.

## Sizes

The build downloads about 9 GB, needs 45 GB of free disk and takes about 30 minutes. The system takes about 16 GB of disk. See [sizes](/systems/sizes/).
