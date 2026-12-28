---
title: "API"
---

# API

With the API a script can send a build, open clean machines, wait for them, take screenshots and close them. Everything the web UI does goes through the same API. Every route is in the [API reference](/api/freshboot-api/).

If you want a ready made command line tool instead, see [command line](/automate/command-line/).

## Make a key

1. Open Settings, then API keys.
2. Pick "New API key". Give it a name, a role and how long it lasts.
3. Copy the key. It starts with `fbk_` and is shown only once.

A key can never do more than your own account. A viewer key can only look, a member key can open machines. You can limit a key to some addresses, and it stops working when you delete it. A key can't make other keys.

Send it with every request:

```sh
export FRESHBOOT_URL=https://freshboot.example.com
export FRESHBOOT_TOKEN=fbk_your_key

curl -fsS -H "Authorization: Bearer $FRESHBOOT_TOKEN" "$FRESHBOOT_URL/api/v1/systems"
```

## Test a build

This script sends a file, opens it on a new Debian machine, waits, takes a screenshot and closes the machine. It ends with an error when the app did not open. It needs `curl` and `jq`. Change `file` and the system to yours. The id of a system is in the answer of `/api/v1/systems`, and the system must be built.

```sh
#!/bin/sh
set -eu
file=galculator_2.1.4-2_amd64.deb
system=debian-13

api() {
  curl --fail-with-body -sS -H "Authorization: Bearer $FRESHBOOT_TOKEN" "$@"
}
json() {
  api -H 'Content-Type: application/json' "$@"
}

# Send the file in pieces.
size=$(wc -c < "$file")
answer=$(json -d "{\"name\":\"$(basename "$file")\",\"size\":$size}" "$FRESHBOOT_URL/api/v1/app-uploads")
upload=$(echo "$answer" | jq -r .id)
piece=$(echo "$answer" | jq -r .chunkSize)
offset=0
while [ "$offset" -lt "$size" ]; do
  tail -c +$((offset + 1)) "$file" | head -c "$piece" |
    api -X PUT -H 'Content-Type: application/octet-stream' --data-binary @- \
      "$FRESHBOOT_URL/api/v1/app-uploads/$upload?offset=$offset" > /dev/null
  offset=$((offset + piece))
done

# Make a build from it.
build=$(json -d "{\"uploads\":[\"$upload\"]}" "$FRESHBOOT_URL/api/v1/builds" | jq -r .id)

# Open it on a new machine.
test=$(json -H "Idempotency-Key: $(date +%s)-$$" \
  -d "{\"name\":\"From a script\",\"build\":\"$build\",\"systems\":[{\"system\":\"$system\"}]}" \
  "$FRESHBOOT_URL/api/v1/tests" | jq -r .id)

# Wait until every machine has a result.
until answer=$(api "$FRESHBOOT_URL/api/v1/tests/$test/wait?until=settled&timeout=60") &&
  [ "$(echo "$answer" | jq -r .done)" = true ]; do
  sleep 1
done
outcome=$(echo "$answer" | jq -r .outcome)
echo "$answer" | jq -r '.outcome, (.machines[].message // empty)'

# Take a screenshot and save it.
machine=$(echo "$answer" | jq -r '.machines[0].id')
json -X POST "$FRESHBOOT_URL/api/v1/machines/$machine/screenshot?wait=30" > /dev/null
shot=$(api "$FRESHBOOT_URL/api/v1/tests/$test/artifacts" |
  jq -r '[.items[] | select(.kind == "screenshot")] | last | .id')
api -o screenshot.png "$FRESHBOOT_URL/api/v1/artifacts/$shot"

# Close the machine. The results stay.
api -X POST "$FRESHBOOT_URL/api/v1/tests/$test/close" > /dev/null
echo "$FRESHBOOT_URL/tests/$test"
[ "$outcome" = opened ]
```

A build can also come from a link. Use `{"link":"https://github.com/you/app"}` instead of `uploads`, and Freshboot takes the files of the newest release. It downloads them after it answers, so wait until the build's `state` is `ready` before you open a test.

The `Idempotency-Key` header makes a retry safe. The same request with the same key gives the same test and opens nothing new.

## Results

`outcome` is one word:

| Outcome          | What it means                                                        |
| ---------------- | -------------------------------------------------------------------- |
| `working`        | Still installing or opening                                          |
| `opened`         | The app opened a window                                              |
| `ready`          | The machine is ready and there was no app to open                    |
| `install_failed` | The installer failed                                                 |
| `crashed`        | The app stopped with an error                                        |
| `not_opened`     | It installed, but no window appeared                                 |
| `timed_out`      | It took too long                                                     |
| `problem`        | Freshboot could not do it, for example no system file for this build |
| `closed`         | The machine was closed before there was a result                     |

`opened` and `ready` are the good ones. [Installing](/use/installing/) says what each state means on the machine.

## Errors and limits

An error has a status code and a body like this:

```json
{ "error": { "code": "not_found", "message": "There is no such route" } }
```

Lists answer with `items` and `next`. Pass `next` back as `cursor` to get more, and `limit` sets how many come at once.

The server allows 3000 requests a minute from one address, and 120 a minute for requests that start machines or fill the disk. After that it answers `429` with "Too many requests. Wait a minute". The answer of every request has the header `X-Freshboot-Version`.
