---
title: "Apps"
---

# Apps

How to add your app, so you can open it on clean machines again and again.

An app has builds, one for each version. A build has files, and each system gets the one that fits it.

## Add a build

Drop files on the Apps page or on "New test", or paste a link. You can give the files of one version together, like the Windows installer and the Linux package.

A link can be:

- A repository or release on GitHub, GitLab, Gitea or Forgejo, also on your own server. The newest release is taken, with its version and notes. For GitHub, `owner/name` is enough.
- A file to download.
- A web address. Each machine opens it in its browser and downloads nothing.

Freshboot reads the name, version and icon from the files where the format has them. A file it can't read is kept and marked as unknown.

A link to a private network or to the Freshboot server itself is refused, unless an admin allows it under Settings, Network defaults.

## Which file each system gets

Each system takes the file that fits its operating system, package type and processor. Under "What each system gets" on the app page you see the choice and can pick another file. Freshboot remembers that for later builds with the same kind of name.

| System            | Files it takes, among others                     |
| ----------------- | ------------------------------------------------ |
| Windows           | `.exe`, `.msi`, `.msix`, `.appx`, `.zip`         |
| Debian and Ubuntu | `.deb`, AppImage, `.flatpak`, `.snap`, `.tar.gz` |
| Fedora            | `.rpm`, AppImage, `.flatpak`, `.tar.gz`          |
| Android           | `.apk`, `.apks`, `.xapk`, `.apkm`                |

A file larger than the limit for app files is refused. See [limits](/run/limits/).

## Follow releases

Let Freshboot take every new release of a repository by itself.

1. Open the app and pick "Follow releases".
2. Paste the link of the repository on GitHub, GitLab, Gitea or Forgejo.
3. For a private repository, add an access token that may read it.
4. Choose whether each new build opens a test, on which systems and for how long.

The first check takes the newest release and leaves the older ones. If the app already has that release, no test opens until the next one. A new release is taken once its files have stopped changing. "Only tags like" takes some tags only, like `v*`, and "Pre releases" takes those too.

| Server            | Token it needs                                                      |
| ----------------- | ------------------------------------------------------------------- |
| GitHub            | A fine grained token with read access to Contents of the repository |
| GitLab            | A project or personal token with `read_api`                         |
| Gitea and Forgejo | A token that may read the repository                                |

GitHub limits how often a server may ask without a token. An admin can save a GitHub token for the whole server under Settings, Server.

A test opened by a follow counts against your limits, records the screen and closes after the time you set.

![The Follow releases page with a GitHub repo, two systems and a test turned on](/img/shots/follow-light.webp#light)
![The Follow releases page with a GitHub repo, two systems and a test turned on](/img/shots/follow-dark.webp#dark)

## Get a message

A webhook sends you a message when a followed release becomes a build, and when its test is ready or fails.

1. Open the app and pick "Follow releases".
2. Under "Webhook", paste the address and pick the format: JSON, Discord, Slack or ntfy.
3. Click "Save webhook".

An admin can add one for every app under Settings, Server. Set the public address there too, so the message has a link. Freshboot tries three times, and the card shows when the last one was sent or why it failed. The address is stored sealed, and afterwards only its host is shown.

The JSON format has `event`, `text`, `url`, `app`, `build`, `version`, `test` and `time`. An address in a private network has to be allowed under Settings, Network defaults.

## Builds from pull requests

The [GitHub Action](/automate/github-action/) and the [command line tool](/automate/command-line/) add builds with the number of a pull request. They show under "Pull requests" on the app. Only the newest one of each pull request is kept, and it is removed 14 days after its last push.

## Keep and delete

Files with the same content are kept once. Set "Builds to keep" on an app to delete older builds. Deleting an app or a build never changes old results.
