---
title: "Installing"
---

# Installing

How Freshboot installs and opens your app, and what each result means.

## How it installs

Pick the way when you open a test, or set it for good in the install settings on the app page. Each system can have its own.

| Choice             | What happens                                                                                                        |
| ------------------ | ------------------------------------------------------------------------------------------------------------------- |
| Install for me     | The installer runs without questions, then the app opens                                                            |
| Let me do it       | The file is put on the desktop and its installer is opened, like your users see it. On Windows SmartScreen asks too |
| Only copy the file | The file is put on the desktop and nothing is opened                                                                |

"Install for me" uses the quiet option of the installer:

| File                              | What runs                                                                 |
| --------------------------------- | ------------------------------------------------------------------------- |
| NSIS                              | `/S`                                                                      |
| Inno Setup                        | `/VERYSILENT /SUPPRESSMSGBOXES /NORESTART /SP-`                           |
| MSI                               | `msiexec /i <file> /qn /norestart`                                        |
| WiX bundle                        | `/quiet /norestart`                                                       |
| Squirrel                          | `--silent`                                                                |
| MSIX, AppX                        | `Add-AppxPackage`                                                         |
| `.deb`, `.rpm`                    | `apt-get install`, `dnf install`                                          |
| `.flatpak`, `.snap`               | `flatpak install`, `snap install --dangerous`                             |
| AppImage and other Linux programs | Made runnable and opened                                                  |
| `.zip`, `.tar.*`                  | Unpacked next to the file. The program that fits the name best is the app |
| `.apk`, `.apks`, `.xapk`, `.apkm` | Installed on the phone                                                    |

Other `.exe` files with "setup" or "install" in the name are opened for you to click through. Any other `.exe` is the app and is only opened.

Installers run as the signed in user, and as administrator when Windows asks for it.

## Install settings

On the app page, "Install and app settings" sets for each system:

- "Installer options", one per line, added after ours
- "What to open", when the installer adds more than one program
- "Seconds to wait" for a window, 60 at first

## What each state means

While a machine works it says "Starting", "Ready", "Copying the file", "Installing" or "Opening the app". Then it ends in one of these:

| State               | What it means                                                           |
| ------------------- | ----------------------------------------------------------------------- |
| App is open         | A window that belongs to your app is visible                            |
| Not checked         | A new window showed up, but nothing ties it to your app. Look yourself  |
| No window seen      | The app runs or ended without an error, and no window showed up in time |
| Copying failed      | The file did not arrive                                                 |
| Install failed      | The installer ended with an error, or waited for a click for too long   |
| App did not open    | The app ended with an error or crashed when it was started              |
| Broke while running | It opened, and later ended with an error or crashed                     |
| Did not start       | The machine itself did not start                                        |

Freshboot never guesses. When it can't know, it says so.

A failure comes with one sentence, the most telling lines of the log and the full log as a file. When your users would first have to install something else, like a runtime or a package, the install fails and names it. Nothing is added quietly.

When the installer shows a window and waits for a click, the progress shows its title. After 2 more minutes the install fails, and the window stays open so you can click yourself.

## Limits

- `.aab` files are only for app stores. Build an APK.
- A 32 bit ARM APK does not run on these phones.
- A web address is checked by loading it too. "App is open" for a web address means the browser shows the page.
