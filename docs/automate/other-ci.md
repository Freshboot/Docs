---
title: "Other CI"
---

# Other CI

Any CI system can test a build with the [command line tool](/automate/command-line/). The job fails when the app does not open, and writes JUnit results.

## What you need

- A key with the role member from Settings, then API keys, saved as the secret `FRESHBOOT_TOKEN`
- The address of your server as `FRESHBOOT_URL`
- A runner that can reach the server

Your server has the tool under `/downloads`, so it always fits your server. `freshboot test` with `--wait` ends with 0 only when every machine opened the app. `--repo` and `--pull-request` keep only the newest build of each merge request.

The examples use one Debian package. Change the file and the systems to yours. On Windows runners download `freshboot-windows-amd64.exe`, on a Mac `freshboot-darwin-arm64`.

## GitLab CI

Save `FRESHBOOT_URL` and `FRESHBOOT_TOKEN` as masked variables. Merge requests from forks don't get protected variables.

```yaml
freshboot:
  image: debian:13
  rules:
    - if: $CI_PIPELINE_SOURCE == "merge_request_event"
  before_script:
    - apt-get update && apt-get install -y curl ca-certificates
    - curl -fsSL "$FRESHBOOT_URL/downloads/freshboot-linux-amd64" -o /usr/local/bin/freshboot
    - chmod +x /usr/local/bin/freshboot
  script:
    - >
      freshboot test dist/app.deb --on debian-13,ubuntu-26.04 --wait --close --junit freshboot.xml
      --repo "$CI_PROJECT_PATH" --pull-request "$CI_MERGE_REQUEST_IID"
      --branch "$CI_MERGE_REQUEST_SOURCE_BRANCH_NAME" --commit "$CI_COMMIT_SHA"
      --back-link "$CI_MERGE_REQUEST_PROJECT_URL/-/merge_requests/$CI_MERGE_REQUEST_IID"
  artifacts:
    when: always
    reports:
      junit: freshboot.xml
```

## Forgejo and Gitea Actions

Build your files into `dist` earlier in the job.

```yaml
- name: Test on clean machines
  env:
    FRESHBOOT_URL: ${{ vars.FRESHBOOT_URL }}
    FRESHBOOT_TOKEN: ${{ secrets.FRESHBOOT_TOKEN }}
    NUMBER: ${{ github.event.pull_request.number }}
    REPO: ${{ github.repository }}
    COMMIT: ${{ github.event.pull_request.head.sha }}
  run: |
    curl -fsSL "$FRESHBOOT_URL/downloads/freshboot-linux-amd64" -o freshboot
    chmod +x freshboot
    ./freshboot test dist/app.deb --on debian-13 --wait --close \
      --repo "$REPO" --pull-request "$NUMBER" --commit "$COMMIT"
```

## Jenkins

In a multibranch pipeline, with the key as a secret text credential named `freshboot-token`:

```groovy
pipeline {
  agent any
  environment {
    FRESHBOOT_URL = 'https://freshboot.example.com'
    FRESHBOOT_TOKEN = credentials('freshboot-token')
  }
  stages {
    stage('Build') {
      steps { sh 'make dist' }
    }
    stage('Freshboot') {
      when { changeRequest() }
      steps {
        sh '''
          curl -fsSL "$FRESHBOOT_URL/downloads/freshboot-linux-amd64" -o freshboot
          chmod +x freshboot
          ./freshboot test dist/app.deb --on debian-13 --wait --close --junit freshboot.xml \
            --repo "${JOB_NAME%/*}" --pull-request "$CHANGE_ID" --commit "$GIT_COMMIT"
        '''
      }
    }
  }
  post {
    always { junit allowEmptyResults: true, testResults: 'freshboot.xml' }
  }
}
```

## A link instead of a test

Add the build and make a link that opens clean machines with it:

```sh
freshboot push dist/app.deb --json
freshboot share <build id> --on debian-13
```

The first command prints the build with its `id`. Put that id in the second one. The link asks to sign in, unless you add `--anyone` and an admin allowed that.
