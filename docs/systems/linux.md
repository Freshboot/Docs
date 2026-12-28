---
title: "Linux"
---

# Linux

Three Linux desktops, each built from the official cloud image of its maker.

| System       | Desktop    | Has among other things                  | Size of a machine               | Updates until    |
| ------------ | ---------- | --------------------------------------- | ------------------------------- | ---------------- |
| Debian 13    | Xfce       | Firefox, LibreOffice, Synaptic          | 2 cores and 2 GB, or 4 and 4 GB | August 9, 2028   |
| Ubuntu 26.04 | GNOME      | Firefox and App Center as snaps         | 4 cores and 4 GB, or 8 GB       | May 29, 2031     |
| Fedora 45    | KDE Plasma | Firefox, LibreOffice, Discover, Flatpak | 4 cores and 4 GB, or 8 GB       | December 8, 2027 |

"Updates until" is the end of support from the maker of the distribution. After it the system still works, but gets no fixes.

In every Linux machine:

- The account is `user` with the password `freshboot`, signed in by itself. It may use `sudo`.
- The keyring is open, so an app that saves a password does not show a window to ask for one.
- Screen lock and screen saver are off.
- The software sources are those of a normal install, and Ubuntu's snaps are set to not update by themselves.
- Fedora keeps SELinux enforcing.

## Rebuild for updates

A machine starts from the system as it was built. To get newer packages, use [Rebuild with updates](/systems/rebuild/).
