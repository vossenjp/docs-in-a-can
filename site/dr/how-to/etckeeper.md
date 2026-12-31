---
title: Etckeeper
tags:
- Backup
- Etckeeper
- Git
- HowTos
---
## Description

> [!IMPORTANT]
> Etckeeper is not (yet) installed by default, so it's probably not there if you need it.  We should change this.

Etckeeper puts the `/etc/` directory into a Git repository by adding a cron job and hooks into the package system (RPM, APT, whatever) to automatically commit changes.  It detects file/dir adds/removes/changes, and tracks metadata changes as well (in `/etc/.etckeeper`).


### Notes

1. Etckeeper will commit at least once a day, and before and after any package system operation (via hooks).
1. Commit logs from the `/etc/cron.daily/etckeeper` cron job are generic, you have to go by date or diff.
1. Commit logs from package system operations will contain some detail about the operation, but you'll probably still have to go by date or diff.
1. The only user who will commit is "root."
1. A user can manually commit via `etckeeper commit 'MESSAGE'` but the commit will still come from root.
1. It is local only, and does not _push_ data anywhere else.  (It can, we just don't.)

> [!WARNING]
> Etckeeper is useless if the server is gone, or `/etc/` itself is deleted.


## Prerequisites/Dependencies

1. Git.
1. The Etckeeper RPMs: `etckeeper` and per-distro dependencies.

### Key Contacts

1. {{< contact "JP" >}}


### Firewall rules / VPNs / Connectivity

1. None, this is local to the host itself.


## Backups

1. Etckeeper automatically tracks changes to the `/etc/` tree.
1. It is local only, and does not _push_ data anywhere else.  (It can, we just don't.)
1. The `/etc/.git/` _may_ exist in backups, if needed.


## Restoring data

This is the main point.  No one cares about backups, only about recovery.  But as noted above, Etckeeper is useless if the server is gone, or `/etc/` itself is deleted.

1. Log in to the server for the configuration you need to restore.
1. Become root.
1. `cd /etc`
1. Perform Git operations to find and recover the configuration you need, or to track changes.  For example:
    1. Look for changes in the `hosts` file: `git log hosts`
    1. Revert or recover a file: `git checkout <file>`
    1. Revert or recover one or more files to a given commit: `git checkout <hash> -- <file> (<fileN>)`
    1. Ask for help for more Git commands, if needed, or see {{< conf "ABC/pages/123456789" "Using+Git" >}}.
    1. You **may** also need to re-run `etckeeper init` to restore file/dir perms.
1. That's it.
