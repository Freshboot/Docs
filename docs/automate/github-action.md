---
title: "GitHub Action"
---

# GitHub Action

Every pull request gets a comment with a link. Whoever clicks it gets clean Windows, Linux or Android machines with that build installed, in their browser. It can also open the machines right away and fail the job when the app does not open.

The action is [Freshboot/Action](https://github.com/Freshboot/Action). It needs your own Freshboot server, and the runner has to reach it.

## Set it up

1. On your server, open Settings, then API keys, and make a key. The role member is enough.
2. In your repository, save the address of the server as the variable `FRESHBOOT_URL` and the key as the secret `FRESHBOOT_TOKEN`.
3. In Freshboot, set the public address under Settings, Server. The links in the comment use it.
4. Add this workflow, with your own build step, files and systems.

```yaml
name: Pull request

on:
  pull_request:

permissions: {}

jobs:
  freshboot:
    runs-on: ubuntu-24.04
    permissions:
      contents: read
      pull-requests: write # to write the comment
    steps:
      - uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1 # v7.0.1
        with:
          persist-credentials: false

      - run: make dist

      - uses: Freshboot/Action@v1
        with:
          url: ${{ vars.FRESHBOOT_URL }}
          token: ${{ secrets.FRESHBOOT_TOKEN }}
          files: dist/*.exe, dist/*.deb
          systems: windows-11, debian-13
```

A new push changes the same comment. This works for branches of your own repository. Pull requests from forks need the two workflows [below](#pull-requests-from-forks).

## Link or test

`mode: link` is the default. It adds the build and makes a link. Nothing opens until somebody clicks it.

`mode: test` also opens the machines, waits, and fails the job when the app does not open on one of them. The comment and the job summary get a table with each system, what happened and links to screenshots.

```yaml
- uses: Freshboot/Action@v1
  with:
    url: ${{ vars.FRESHBOOT_URL }}
    token: ${{ secrets.FRESHBOOT_TOKEN }}
    files: dist/*.deb
    systems: debian-13, ubuntu-26.04
    mode: test
    record: true
    keep: 30
```

`keep: 30` leaves the machines open for 30 minutes so you can look at them.

## Inputs

| Input          | Default                | What                                                                                      |
| -------------- | ---------------------- | ----------------------------------------------------------------------------------------- |
| `url`          |                        | Address of your server                                                                    |
| `token`        |                        | API key of your server                                                                    |
| `files`        |                        | Files of the build, as paths or patterns, separated by commas or lines                    |
| `systems`      |                        | 1 to 10 system ids, like `windows-11, debian-13`. Systems shows them                      |
| `mode`         | `link`                 | `link` or `test`                                                                          |
| `app`          | name of the repository | Name of the app on the server                                                             |
| `version`      | from the run           | Version of the build. Empty gives `pr12-abc1234`, the tag, or the branch and commit       |
| `network`      | `internet`             | `internet`, or `off` for machines without any network                                     |
| `record`       | `false`                | Record the screens of a test                                                              |
| `keep`         | `60` link, `0` test    | Minutes. In link mode how long a machine lives, in test mode how long it stays open after |
| `timeout`      | `20`                   | Minutes a test may take                                                                   |
| `comment`      | `on`                   | `on` or `off`, the comment on the pull request                                            |
| `anyone`       | `false`                | Let people without an account open the link                                               |
| `link-days`    | `14`                   | Days the link works. The server may allow fewer                                           |
| `github-token` | the job's token        | Only for the comment. It needs `pull-requests: write`                                     |

The files have to be in the workspace or in `runner.temp`. Each system gets the file that fits it. The job fails when a system has no file.

## Outputs

| Output      | What                                                                                    |
| ----------- | --------------------------------------------------------------------------------------- |
| `share-url` | Link that opens clean machines with the build                                           |
| `test-url`  | Page of the test, only in test mode                                                     |
| `build-id`  | Id of the build on the server                                                           |
| `outcome`   | `opened` when all went well, else what went wrong, like `not_opened`. Only in test mode |
| `results`   | JSON per system with `outcome`, `message` and `screenshots`. Only in test mode          |

## Who can open the link

The link asks to sign in to your server, so only your people can use it. Screenshot and test links always need that.

With `anyone: true` whoever has the link can use it. On a public repository that is everyone who reads the pull request, the job summary or the log. They get machines on your server that run your build. Those count against the limits of the account of the key, and at most 5 run at once per link (more when you ask for more systems). The machines can't reach your server or your private network, but they can use your internet connection. Use `network: off` if your app does not need it.

An admin first has to turn on "People without an account" and "New machines for anyone" under Settings, Server.

## Old builds

The server keeps only the newest build of each pull request and removes it 14 days after the last push. Links to a removed build stop working. An admin can change the days under Settings, Limits.

## Reach your server

When the runner can't reach the server, the job says `Can't reach the Freshboot server` and why. Pick one:

- A public address with HTTPS. See [HTTPS](/install/https/). The link then works from anywhere.
- A runner in your network, with `runs-on: self-hosted`. On a public repository, never let a self hosted runner run `pull_request` jobs, since anyone can send code to them. The second workflow for forks runs nothing of the pull request and is safe.
- Tailscale. Connect the job to your network first with [Tailscale's action](https://github.com/tailscale/github-action). Then only people in your network can open the link.

For a certificate you made yourself, set `NODE_EXTRA_CA_CERTS` on the step to a file with that certificate.

## Pull requests from forks

A workflow that runs for a pull request from a fork gets no secrets, so it can't send anything to your server. That is on purpose: it runs code a stranger wrote.

Do not solve it with `pull_request_target` and a checkout of the pull request. That event has your secrets and a token that can write to your repository, and a build runs whatever the pull request says in its scripts, packages and settings. A stranger could take all of it.

Use two workflows. The first builds with no rights and keeps the files. The second runs from your default branch after it, with the secret, and only moves those files to your server.

`.github/workflows/build.yml`:

```yaml
# Builds every pull request, also from forks. It has no secrets and no rights.
name: Build

on:
  pull_request:

permissions: {}

jobs:
  build:
    runs-on: ubuntu-24.04
    permissions:
      contents: read
    steps:
      - uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1 # v7.0.1
        with:
          persist-credentials: false

      # Your build. It runs the code of the pull request.
      - run: make dist

      - uses: actions/upload-artifact@cf430e030ddbb5b0abf93d22962f4752f3646cd9 # v7.0.2
        with:
          name: build
          path: dist/
          if-no-files-found: error
```

`.github/workflows/freshboot.yml`:

```yaml
# Takes the files the Build workflow made and puts a link on the pull request.
# It has the secret, so it never checks out or runs anything of the pull request.
name: Freshboot

# It runs from the default branch, so a pull request can't change it.
on: # zizmor: ignore[dangerous-triggers] nothing from the run is executed
  workflow_run:
    workflows: [Build]
    types: [completed]

permissions: {}

# A newer push of the same pull request stops the run for the older one.
concurrency:
  group: freshboot-${{ github.event.workflow_run.head_repository.full_name }}-${{ github.event.workflow_run.head_branch }}
  cancel-in-progress: true

jobs:
  open:
    if: github.event.workflow_run.event == 'pull_request' && github.event.workflow_run.conclusion == 'success'
    runs-on: ubuntu-24.04
    permissions:
      actions: read # to take the files of the other run
      pull-requests: write # to write the comment
    steps:
      # Outside the workspace, the files are only data here.
      - uses: actions/download-artifact@9000827ccba6bdab643e8b6fd33ac0654aef8333 # v8.0.2
        with:
          name: build
          path: ${{ runner.temp }}/build
          run-id: ${{ github.event.workflow_run.id }}
          github-token: ${{ github.token }}

      - uses: Freshboot/Action@v1 # zizmor: ignore[unpinned-uses] or pin a commit
        with:
          url: ${{ vars.FRESHBOOT_URL }}
          token: ${{ secrets.FRESHBOOT_TOKEN }}
          files: |
            ${{ runner.temp }}/build/*.exe
            ${{ runner.temp }}/build/*.deb
          # Write the name here. Without it the repository's name is used.
          app: my-app
          systems: windows-11, debian-13
```

What keeps this safe:

- The second workflow has no checkout and runs nothing from the files. Keep it that way.
- The app name and the systems are written in your workflow, not read from the files.
- The pull request number, branch, commit and author come from GitHub, not from the artifact. The action finds the pull request itself and does nothing when a newer commit is already there.
- The files do run on your machines, where they can't reach your server or your network. Anyone who can open a pull request can make your server run them, within the limits of the account of the key.
