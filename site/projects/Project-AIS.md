---
title: Sample Project Accept into Service
tags:
- AIS
- Checklist
- Project
---

## Quick and Dirty AIS Checklist

This is a low-level team AIS (Accept into Service) checklist.

1. What team(s) are involved?
2. What is the demarcation and roles & responsibilities between teams?
3. Who can we escalate to?  Other team(s)?  Vendors?  How?
4. How do we know there's a problem **we** need to worry about?  Ideally we get a trouble ticket, possibly from a monitoring system.
    1. How do we know when it's broken?
    2. How do we know when it's fixed?
    3. How do we find out where the problem is?  Need design docs?
    4. Where is change control tracked and what changed recently?
        1. Can you put it back the way it was before?
    5. Where is code tracked and what changed recently?
        1. Can you put it back the way it was before?
    6. Is the disk full?  (Probably.  Or else it's SELinux or DNS or maybe TLS certs.)
5. Where do we open ticket(s) and document steps?  Who should be a watcher?
6. How do we communicate with whom about an outage and/or issue?
7. How do we pretend to be a customer, to see what they see?
8. How do we check monitoring?
    1. What is being monitored?  Is that enough?
    2. What are the alerts and history?  Do alerts actually get to us?
9. How do we log in to the system(s)?
    1. Credentials?
    2. Protocol?
        1. SSH?
        2. Web UI?
            1. Where do we go once we're in?
    3. Console?
10. How do we check logs?
    1. External data pool/lake/retention/whatever?
    2. Internal to the syste,?
11. How do we change things to allow diagnostics (`tcpdump`?) or to see if that fixes it?
    1. FW rules, AWS Security Groups, IAM permissions, probably lots more.
12. How do we safely add disk space or re-size instances?
13. How do restores from backups work?
    1. How do we restore parts of it?
    2. How do we restore ALL of it?
    3. THEN what happens?
14. How do we close communications?
15. Docs/KB, trouble tickets?
16. Post mortems?

## Longer, higher level AIS

### Hardware
- Details of hardware maintenance contracts in place
- Firewalls configured
- Hardware recorded in CMDB
    - Firmware upgrade process in place
- Builds AIS complete and traps tested

### Support
- All support arrangements agreed and in place
- SLA
- Root PW Management process agreed
- Support connectivity to servers in place (e.g., monitoring)
- Contract Support Hours / FTS
- Vendor Support
- Ticket System in place
- Sever management access
- Startup/ Shutdown process
- 2nd line/ 3rd line support

### Training
- Knowledge transfers
- Technical Overview
- Service Overview

### Monitoring
- Monitoring Configured
- Application traps configured and tested
- Test and POC areas built and accepted

### Accounts
- New user access
- Password policy
- User leaving process
- Admin policy

### Documents
- Gather key contract documents
- High Level Design
- High Level Design
- Runbooks written, tested, and accepted
- Problem Management Process document
- Change Management Process document
- Network Diagrams

### Problem and Change Management process
- Problem Management process in place
- Change Management process in place
    - Change embargos listed

### Security
- Security audited and approved
- Patching process defined and tested
    - Maintenance windows defined
- Change Management process in place as above

### Backups
- Backup process defined
- Full back ups taken
- Recovery process documented AND TESTED

### End-to-end Testing
- Has E2E testing been agreed with stakeholders
- Code Repository
- Coding Standards Adhered / Code Review

### Risks and issues
- Risk registry and management process defined
- All defects not going to be fixed to have a committed fix date and agreed work around

## Even more complicated AIS

As needed...
