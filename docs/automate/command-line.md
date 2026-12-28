---
title: "Command line tool"
---

<!-- Made by scripts/gen-cli.mjs from the help of the tool. Do not edit. -->

# Command line tool

The `freshboot` command does from a terminal or CI what the app does in the browser.

## Get it

Your server has it for Linux, macOS and Windows at `/downloads`, so it always fits your server. On Linux:

```bash
curl -fsSL https://freshboot.example.com/downloads/freshboot-linux-amd64 -o freshboot
chmod +x freshboot
sudo mv freshboot /usr/local/bin/
```

The other files are `freshboot-linux-arm64`, `freshboot-darwin-amd64`, `freshboot-darwin-arm64`, `freshboot-windows-amd64.exe` and `freshboot-windows-arm64.exe`.

## Sign in

```bash
freshboot login https://freshboot.example.com
```

It opens a page where you approve this computer. In CI nothing signs in: set `FRESHBOOT_URL` to the address of your server and `FRESHBOOT_TOKEN` to an API key.

## Exit codes

`freshboot test --wait` ends with one of these:

| Code | What |
| --- | --- |
| 0 | Every machine opened the app |
| 1 | Anything else |
| 2 | A mistake in the command |
| 3 | An install failed |
| 4 | The app crashed |
| 5 | Timed out |
| 6 | The server or a machine had a problem |
| 7 | No window was seen |
| 130 | Stopped |

Add `--json` to any command for output a script can read.

## Test apps

### freshboot apps

List your apps

```txt
freshboot apps [flags]
```

```bash
freshboot apps
```

### freshboot close

Close machines. Everything on them is gone, the results stay

```txt
freshboot close <test or machine>... [flags]
```

```bash
freshboot close t_abc123
freshboot close m_abc123 m_def456
```

### freshboot ls

List tests and their machines

```txt
freshboot ls [flags]
```

```bash
freshboot ls
freshboot ls --all --limit 100
```

Options:

```txt
    --all         also tests that are over
    --limit int   how many at most, newest first (default 50)
```

### freshboot open

Open the page of a test in the browser

```txt
freshboot open <test or machine> [flags]
```

```bash
freshboot open t_abc123
freshboot open m_abc123 --print
```

Options:

```txt
    --print   only print the address
```

### freshboot push

Add a build of your app. Give the files of it, like the Windows installer and
the Linux package of one version, or one link to a file, a release or a
repository. The server reads which app and version it is.

```txt
freshboot push <file or link>... [flags]
```

```bash
freshboot push hello_1.4.0_amd64.deb
freshboot push hello.exe hello.deb --app Hello --version 1.4.0
freshboot push https://github.com/example/hello
freshboot push https://hello.example.com --web
```

Options:

```txt
    --app string         add it to your app of this name, or make one
    --author string      in CI: who wrote the change
    --back-link string   in CI: the address of the pull request or the run
    --branch string      in CI: the branch
    --commit string      in CI: the commit, as hex
    --private            only you and admins can see a new app
    --pull-request int   in CI: the pull or merge request, only its newest build is kept
    --repo string        in CI: the repository the build is from, like group/app
    --version string     the version, when the file does not say it
    --web                the link is a website to open, not a download
```

### freshboot results

What tests left behind

```txt
freshboot results [flags]
```

```bash
freshboot results download t_abc123
```

#### freshboot results download

Get screenshots, videos, logs and reports of a test as a zip

```txt
freshboot results download <test> [file] [flags]
```

```bash
freshboot results download t_abc123
freshboot results download t_abc123 results.zip
freshboot results download t_abc123 --only screenshots
```

Options:

```txt
    --only string   screenshots: nothing else
```

### freshboot share

Make a link to share. A test or a machine gives a link to watch it live, with
--result a link to what it left. A build with --on gives a link that opens brand
new machines with it. That one is only for people with an account, unless you
give --anyone and the server allows it.

```txt
freshboot share <test, machine or build> [flags]
```

```bash
freshboot share t_abc123
freshboot share m_abc123 --control --hours 2
freshboot share t_abc123 --result --show screenshots,video
freshboot share b_abc123 --on windows-11,debian-13
freshboot share t_abc123 --password-stdin < password.txt
```

Options:

```txt
    --anyone           for a build: also people without an account may open it
    --control          whoever has the link may use mouse and keyboard
    --hours int        how long the link works (the server has a usual time)
    --on strings       for a build: the systems somebody can open
    --password-stdin   ask for a password, read from the input
    --result           a link to the results, not to the live screens
    --show strings     what a link with --result shows (default [screenshots,video,logs,changes,sites])
```

### freshboot test

Open your app on brand new machines. What to test can be a file, a link to
one, the name or id of an app you added before, a build id, or with --web the
address of a website. Without it the machines open empty.

With --wait it follows every machine and ends with 0 only if all of them opened
the app (or are ready, when nothing was to install). See freshboot help for the
other exit codes. Ctrl+C asks whether to close the machines, in CI it closes
them.

```txt
freshboot test [file, link, app or address] --on <systems> [flags]
```

```bash
freshboot test hello_1.4.0_amd64.deb --on debian-13,ubuntu-26.04 --wait
freshboot test Hello --on windows-11 --record --keep 30m
freshboot test https://hello.example.com --web --on android-17-phone
freshboot test ./dist/setup.exe --on windows-11 --junit results.xml --close
```

Options:

```txt
    --app string         when a file or link is new: add it to your app of this name
    --author string      in CI: who wrote the change
    --back-link string   in CI: the address of the pull request or the run
    --branch string      in CI: the branch
    --close              close the machines when done, waits too
    --commit string      in CI: the commit, as hex
    --host string        id of the host to use (see freshboot hosts)
    --install string     auto, manual (you click through it) or none (only copy the file)
    --junit string       write the results to this file as JUnit XML, waits too
    --keep duration      close the machines after this long, like 30m or 2h
    --name string        what to call the test
    --network string     internet (usual) or off
    --on strings         the systems, like windows-11,debian-13 (see freshboot systems)
    --private            only you and admins can see it
    --pull-request int   in CI: the pull or merge request, only its newest build is kept
    --record             record the screens
    --repo string        in CI: the repository the build is from, like group/app
    --timeout duration   how long --wait waits (default 30m0s)
    --version string     which version of the app, or the version of a new file
    --wait               wait and say how every machine did
    --web                the link is a website to open, not a download
```

## Use machines

### freshboot changes

Show what is different from a clean machine

```txt
freshboot changes <machine> [flags]
```

```bash
freshboot changes m_abc123
freshboot changes m_abc123 --json > changes.json
```

### freshboot click

Click or tap on the screen of a machine. x and y are pixels as in a screenshot.

```txt
freshboot click <machine> <x> <y> [flags]
```

```bash
freshboot click m_abc123 640 400
freshboot click m_abc123 30 30 --double
```

Options:

```txt
    --button string   left, middle or right (default "left")
    --double          click twice
```

### freshboot cp

Copy a file to or from a machine. A place on a machine is &lt;machine>:&lt;path>.

A machine takes files into its desktop or downloads folder, so to a machine the
path is desktop, downloads or nothing. From a machine give the whole path.

```txt
freshboot cp <from> <to> [flags]
```

```bash
freshboot cp notes.txt m_abc123:
freshboot cp photo.png m_abc123:desktop
freshboot cp m_abc123:/etc/os-release .
freshboot cp "m_abc123:C:\Users\user\Downloads\report.pdf" report.pdf
```

### freshboot logs

Show the logs of a machine. They are also kept with the test. With -f it keeps
showing what is new until Ctrl+C, and keeps nothing.

```txt
freshboot logs <machine> [flags]
```

```bash
freshboot logs m_abc123
freshboot logs m_abc123 -f
freshboot logs m_abc123 --since 10m --json
```

Options:

```txt
-f, --follow           keep showing new lines
    --since duration   only lines from the last time, like 10m
```

### freshboot mcp

Let an AI agent on this computer use Freshboot through the Model Context
Protocol, with your saved login or FRESHBOOT_URL and FRESHBOOT_TOKEN. Your agent
starts it, you don't. It can also send app files from this computer and save
files from machines here.

```txt
freshboot mcp [flags]
```

```bash
claude mcp add freshboot -- freshboot mcp
```

### freshboot net

Show where a machine connects to, or cut its network

```txt
freshboot net <machine> [flags]
```

```bash
freshboot net m_abc123
freshboot net m_abc123 --connections
freshboot net m_abc123 --off
```

Options:

```txt
    --connections   every connection instead of every site
    --off           cut the network
    --on            give it the internet again
```

### freshboot run

Run a command on a machine. It ends with the exit code of the command, with
124 when the command took too long and with 125 when it could not be run.

One argument is a line for the shell of the machine, so pipes work. Several
arguments are passed on word for word.

```txt
freshboot run <machine> -- <command>... [flags]
```

```bash
freshboot run m_abc123 -- uname -a
freshboot run m_abc123 -- "ls /opt | grep hello"
freshboot run m_abc123 --admin -- apt-get install -y curl
```

Options:

```txt
    --admin              as administrator or root
    --timeout duration   how long the command may take, at most 1h (default 1m0s)
```

### freshboot shot

Take a screenshot. It is also kept with the test. The file - writes it to the output.

```txt
freshboot shot <machine> [file] [flags]
```

```bash
freshboot shot m_abc123
freshboot shot m_abc123 screen.png
freshboot shot m_abc123 - > screen.png
```

### freshboot type

Type on the keyboard of a machine

```txt
freshboot type <machine> [text]... [flags]
```

```bash
freshboot type m_abc123 "hello there"
freshboot type m_abc123 secret --enter
```

Options:

```txt
    --enter   press Enter after it
```

### freshboot wipe

Make a machine brand new again

```txt
freshboot wipe <machine> [flags]
```

```bash
freshboot wipe m_abc123
```

## The server

### freshboot hosts

List the servers that run machines

```txt
freshboot hosts [flags]
```

```bash
freshboot hosts
```

### freshboot login

Sign in to a server. It opens a page where you approve this computer, so no
key has to be copied. The key is kept in a file only you can read.

In CI nothing has to sign in: set FRESHBOOT_URL and FRESHBOOT_TOKEN.

```txt
freshboot login <address> [flags]
```

```bash
freshboot login https://freshboot.example.com
freshboot login freshboot.example.com --role viewer
freshboot login https://freshboot.example.com --with-key < key.txt
```

Options:

```txt
    --no-browser    only print the address of the page
    --role string   what the key may do: viewer, member or admin (default "member")
    --with-key      take a key from Settings instead, read from the input
```

### freshboot logout

Forget the key on this computer

```txt
freshboot logout [flags]
```

```bash
freshboot logout
```

### freshboot status

Say which server is used and who you are there

```txt
freshboot status [flags]
```

```bash
freshboot status
```

### freshboot systems

List the systems you can open

```txt
freshboot systems [flags]
```

```bash
freshboot systems
freshboot systems --json
```
