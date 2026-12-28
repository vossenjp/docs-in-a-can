---
title: Postfix VMs
categories:
- DC-Rebuild-Part6
tags:
- TODO
- Infrastructure
- Mail
- Postfix
- email
---
## System Information

- **Role:** mail
- **Example System Name:**
- **System Owner:** Team
- **Primary Contact:** {{< contact "JP" >}}
- **Secondary Contact:** {{< contact "TBA" >}}
- **Last Tested:** See [sign-off](#sign-off)
- **TLS:** No
- **Backup Profile:** None
- **MTPD:** 24 hours
- **RTO:** 4 hours
- **RPO:** 24 hours


## System Purpose

Postfix servers are our internal email relay servers.

These servers are **cattle**.

1. These are critical for alerts for some teams.
2. These are important for various reports and so we find out about unexpected (cron) errors.


## Affected Entities

- Infrastructure
- Other Teams


## Dependencies

### Build/recover

1. [Hypervisor & storage](/categories/DC-Rebuild-Part4).
1. {{< xref "dr/how-to/ansible" >}}.


### Firewall rules / VPNs / Connectivity

1. SMTP (TCP/25) connectivity from all infrastructure.
1. SMTP (TCP/25) connectivity to and from each other
1. SMTP (TCP/25) connectivity to and from upstream servers
1. Connectivity to upstream DNS and Mail Relays.

| Source          | Destination        | Port | Bilateral |
|-----------------|--------------------|------|-----------|
| All servers     | This host          | 25   | No        |
| `*postfix*`     | This host          | 25   | No        |
| This host       | `*postfix*`        | 25   | No        |


### In-life

1. Network connectivity.
1. DNS resolution.
1. Relay Services
1. Various details handled by the Ansible install playbook and role.


## Backups

These servers are cattle and do not have or need backups.


## Recovery Scenarios

FIXME, all to be added...


## Post-Recovery Actions

1. Document any issues encountered during recovery
2. Update these recovery procedures based on lessons learned
3. Review backup coverage and frequency
4. Verify monitoring alerts are properly configured
5. Update system inventory documentation
6. Consider improvements to high availability options


## Sign-off

|               | Date | Person | Notes |
| ------------- | ---- | ------ | ----- |
| Last reviewed |      |        |       |
| Last tested   |      |        |       |
