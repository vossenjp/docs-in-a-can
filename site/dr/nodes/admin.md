---
title: Admin VMs
categories:
- DC-Rebuild-Part5
tags:
- TODO
- Ansible
- Backedup
- Critical
- Infrastructure
- Jumphost
- TLS
---
## System Information

- **Role:** admin
- **Example System Name:**
- **System Owner:** Team
- **Primary Contact:** {{< contact "TBA" >}}
- **Secondary Contact:** {{< contact "TBA" >}}
- **Last Updated:** 2025-01-07
- **Last Tested:** See [sign-off](#sign-off)
- **TLS:** Yes
- **Backup Profile:**
- **MTPD:** 24 hours
- **RTO:** 4 hours
- **RPO:** 24 hours


## Assumptions and Warnings

To be added as needed.


## System Purpose

Admin servers serve as centralized management and automation platforms for the infrastructure. These systems host Ansible automation tools and serve as jump hosts for administrative access to the entire estate.

Key functions include:
- Infrastructure-as-Code automation using Ansible
- Configuration management across all Linux-based services
- Centralized deployment and orchestration of system updates
- Jump host functionality for secure administrative access
- Automated provisioning and configuration of new systems
- Security patching and compliance enforcement
- Monitoring and alerting system management
- DevOps CI/CD pipeline support


## Affected Entities

- All automated deployments and configurations
- Infrastructure provisioning workflows
- Security patching and updates
- Monitoring and alerting systems
- DevOps CI/CD pipelines


## Dependencies

- **Network connectivity:** SSH access (22/tcp) from admin hosts to all managed servers
- **Ansible Vault Key:** the `ansible.cfg:vault_password_file` that exists *outside* of Git and unlocks the Ansible Vault
- **SSH Private Key:** Authentication key for accessing remote systems (referenced in `ansible.cfg`)
- **Root/Sudo Access:** Credentials for root-level privileges on all managed systems
- **Python Environment:** Python3, pip, and virtualenv for Ansible execution
- **Git Repository Access:** Repository containing the Ansible codebase
- **Backup infrastructure:** For configuration and data restoration
- **DNS resolution:** For hostname resolution across the estate
- **SSHD Service:** Running on all managed servers for remote access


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
