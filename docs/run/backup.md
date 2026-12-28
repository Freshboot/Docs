---
title: "Backup"
---

# Backup

What to copy from the data folder, and how to put it back.

## What is worth keeping

| Folder in `/data`                                        | What                                           | Keep it                          |
| -------------------------------------------------------- | ---------------------------------------------- | -------------------------------- |
| `db`                                                     | Accounts, apps, tests and settings             | Yes                              |
| `keys`                                                   | The key that opens stored secrets, like tokens | Yes, with `db`                   |
| `apps`                                                   | The files of your apps                         | If you can't download them again |
| `results`                                                | Screenshots, videos and logs                   | If you want old results          |
| `iso`                                                    | Windows ISOs you put there                     | If you can't download them again |
| `systems`                                                | Built systems                                  | No, build them again             |
| `downloads`, `cache`, `uploads`, `artifacts`, `machines` | Temporary                                      | No                               |

Keep `db` and `keys` together. Without the key, saved tokens and webhook addresses can't be read. Treat the backup like a password, since it holds your accounts.

## Make a backup

Stop Freshboot so the database is not written while you copy it. Open machines close. Then copy the folders into the current directory:

```bash
docker stop freshboot
docker run --rm --volumes-from freshboot -v "$PWD":/backup alpine \
  tar czf /backup/freshboot-backup.tar.gz -C /data db keys apps results
docker start freshboot
```

Add `iso` to the list if you use that folder.

## Restore

On a new server, install Freshboot with the same or a newer version, start it once, then:

```bash
docker stop freshboot
docker run --rm --volumes-from freshboot -v "$PWD":/backup alpine \
  sh -c 'cd /data && rm -rf db keys apps results && tar xzf /backup/freshboot-backup.tar.gz'
docker start freshboot
```

Then [build your systems](/start/first-test/) again. Extra hosts keep their own key and connect again when the server is back at the same address.

## After a power cut

The database can be missing the changes of the last half minute before the power went. Freshboot starts again as usual, but open machines are gone.
