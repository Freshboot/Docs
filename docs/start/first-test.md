---
title: "Your first test"
---

# Your first test

At the end of this page your app is installed and open on a brand new machine in your browser, and the result is kept. Once a system is built, this takes under five minutes.

## Build a system

You need one built system. Each system is built once on your server.

1. Open Systems.
2. Pick a system and build it. Debian 13 is a good first one.

Freshboot downloads the system, installs it and waits until it is quiet. For Debian this takes about half an hour, most of it waiting. Windows takes about as long, plus its larger download. You can leave the page. [Windows](/systems/windows/), [Linux and Android](/systems/linux/) say what each one needs.

## Open your app

1. Pick "New test", the plus button at the top left.
2. Drop your installer on the page, or paste a link to it. A `.deb` for Debian, an `.exe` or `.msi` for Windows, an `.apk` for Android.
3. Tick the systems. A system that is not built has a button to build it.
4. Pick "Open 1 machine".

The machine shows up in your browser, installs the app and opens it. The status at the top says "App is open" when a window appeared.

![A Debian machine in the browser with the installed app open](/img/shots/first-test-light.webp#light)
![A Debian machine in the browser with the installed app open](/img/shots/first-test-dark.webp#dark)

Use it like any computer. The row above the screen has keys, clipboard, sound, screen size, screenshot and wipe. See [the wall and the machine view](/use/wall/).

## Close it

Open "More actions" above the screen and pick "Close machine". Everything on the machine is gone.

The proof stays. Open Results to see the test, its screenshots and logs. See [results](/use/results/).

## Next

- [Add your apps](/use/apps/) so new releases become builds by themselves
- [Share a test](/use/sharing/) with a link
- [Run tests from your CI](/automate/github-action/)
