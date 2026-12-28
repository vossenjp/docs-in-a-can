---
title: "{{ replace .Name "-" " " | title }} VMs"
categories:
- DC-Rebuild-Part4
- DC-Rebuild-Part5
tags:
- Infrastructure
- Monitoring
- Tenant
---
## System Information

- **Role:** {{ replace .Name "-" " " | title }}
- **Example System Name:** ???.example.com
- **System Owner:** My Team
- **Primary Contact:**  {{< contact "TBA" >}}
- **Secondary Contact:** {{< contact "TBA" >}}
- **Last Tested:** See [sign-off](#sign-off)
- **MTPD:** 24 hours
- **RTO:** 4 hours
- **RPO:** 24 hours


## System Purpose

FIXME: servers do FIXME: thing:

- FIXME: 1
- FIXME: 2
- FIXME: 3


## Affected Entities

- All automated deployments and configurations
- Infrastructure provisioning workflows
- Security patching and updates
- Monitoring and alerting systems
- DevOps CI/CD pipelines


## Dependencies

- Network connectivity
- Backup infrastructure
- DNS resolution
- Authentication services (LDAP/AD)
- Storage for VM provisioning


### Build/recover

1. [Hypervisor & storage](/categories/DC-Rebuild-Part4).
1. {{< xref "dr/how-to/ansible" >}}.
1. What else?


### Firewall rules / VPNs / Connectivity

1. Stock Ansible, Backup, and email rules here.
1. What else?

| Source          | Destination        | Port | Bilateral |
|-----------------|--------------------|------|-----------|
| Ansible         | This host          | 22   | No        |
| Backup          | This host          | 22   | No        |
| This host       | `*postfix*`        | 25   | No        |
| ?               | ?                  | ?    | ?         |


### In-life

1. Network connectivity.
1. DNS resolution.
1. Relay Services
1. Various details handled by the Ansible install playbook and role.


## Backups

These servers are cattle and do not have or need backups.
--OR--
Include backup locations/details.

## Recovery Scenarios

### Scenario 1: Service Failure (System Still Accessible)

**Trigger:** Critical service failure, configuration error, or software issue


#### Recovery Steps:

1. **Assessment (15 min)**
   - Identify failed services
   - Check system logs
     ```bash
     journalctl -xb
     tail -n 1000 /var/log/messages
     ```
   - Verify disk space and resource utilization
     ```bash
     df -h
     free -m
     top
     ```

2. **Service Restoration (30 min)**
   - Restart failed services
     ```bash
     systemctl restart FIXME.service
     ```
   - Check configuration files for errors
     ```bash
     ansible-playbook --syntax-check /home/ansible/playbooks/*.yml
     sshd -t
     ```
   - Restore configuration from backup if needed
     ```bash
     backup-restore-file backup01.example.com 0 /etc/ansible /tmp/restore/
     cp -a /tmp/restore/etc/ansible/* /etc/ansible/
     ```

3. **Validation (15 min)**
   - Verify service status
     ```bash
     systemctl status FIXME.service
     ```
   - Test basic functionality
     ```bash
     ansible all -m ping -l test_servers
     ssh -v test_server
     ```

### Scenario 2: Complete System Failure (Server Rebuild Required)

**Trigger:** Hardware failure, OS corruption, or catastrophic system failure


#### Recovery Steps:

1. **Assessment (15 min)**
   - Determine extent of failure
   - Identify last known good backup
   - Notify stakeholders of outage and estimated recovery time

2. **Infrastructure Preparation (30 min)**

3. **Base System Configuration (45 min)**
   - Install required packages = FIXME: Ansible should Just Do This
   - Configure SSH server = FIXME: Ansible should Just Do This
   - Configure firewall = FIXME: Ansible should Just Do This

4. **Data Restoration (1-2 hours)**
   - Restore home directories and configuration
   - Restore application data

5. **Service Configuration (30 min)**
   - Configure Ansible
     ```bash
     mkdir -p /etc/ansible
     cp -a /tmp/restore/etc/ansible/* /etc/ansible/
     ```
   - Set up cron jobs
     ```bash
     cp /tmp/restore/var/spool/cron/user /var/spool/cron/
     ```
   - Configure monitoring agents

6. **Validation (30 min)**
   - Verify all services are running
     ```bash
     systemctl status sshd FIXME
     ```
   - Test Ansible functionality
     ```bash
     sudo -u user ansible-playbook /home/ansible/test-playbook.yml --check
     ```
   - Verify SSH access and jump host functionality
   - Test monitoring agent reporting


## Validation Checklist

- [ ] Server is accessible via SSH
- [ ] All required services are running
- [ ] Ansible playbooks execute successfully
- [ ] User accounts have correct access
- [ ] Opsview monitoring is reporting correctly
- [ ] Scheduled tasks are running as expected
- [ ] All required data is present and accessible
- [ ] Security configurations are properly applied


## Contact Information for Escalation

1. **Team Lead**
   - Name:
   - Phone:
   - Email:

2. **IT Operations Manager**
   - Name:
   - Phone:
   - Email:

3. **CIO/IT Director**
   - Name:
   - Phone:
   - Email:


## Post-Recovery Actions

1. Document any issues encountered during recovery
2. Update recovery procedures based on lessons learned
3. Review backup coverage and frequency
4. Verify monitoring alerts are properly configured
5. Update system inventory documentation
6. Consider improvements to high availability options


## Sign-off

|               | Date | Person | Notes |
| ------------- | ---- | ------ | ----- |
| Last reviewed |      |        |       |
| Last tested   |      |        |       |
