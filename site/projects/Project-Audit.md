---
title: Sample Project Audit
tags:
- Audit
- Checklist
- Project
---

## Credit

From: <https://bluesock.org/~willkg/blog/dev/auditing_projects.html>
* Tuesday January 7, 2020, Will Kahn-Greene
* License: CC BY-SA 3.0

### High-Level
1. What is it?
2. What are the project details?
3. How is it maintained?
4. What is the current status?

### For services:
1. Why does this service exist and what are the goals?
2. Development and maintenance load.
3. Security policies and processes.
4. Project workflow.
5. Data collection, access, usage, and retention policies and processes.
6. Data flow.
7. Uptime and reliability.
8. Observability.
9. Stakeholders and impact on them.
10. Costs and budgets.
11. Infrastructure, deploys, runbooks.
12. Documentation, training, and support.

### For non-service projects:
1. Why does this service exist and what are the goals?
2. Development and maintenance load.
3. Security policies and processes.
4. Project workflow.
5. Stakeholders and impact on them.
6. Documentation, training, and support.

### Part 1: What is it?

#### Mission
1. Why does this project exist?
2. What does this project do?
3. What is the context in which it exists?

#### Stakeholders
1. Who has worked on this project in the past?
2. Who is currently working on this project?
3. Who are the stake-holders?
4. (services) Who "owns" this service?
5. Who will cry out in anguish when the service goes down or the tool/library has a bug?
6. Are there other projects that depend on it? What are they?
7. Are there users or groups of users that this project is working towards?
8. Is there an active community around this project?

#### Community
1. Does this project have an active community?
2. Is there a code of conduct? Is the community healthy?
3. Where does this community hang out?

#### Impact
1. Does this project affect revenue?
2. Does this project have a budget? Is it within the budget?
3. Does this project have service-level agreements (SLA) or service-level objectives (SLO)? What are they?

### Part 2: What are the project details?

#### Project details
1. What are the URLs to project documentation like the website, user documentation, tutorials, howtos, license, runbook, roadmap, etc?
2. What are the URLs to project management resources like the code repository, issue tracker, milestone tracker, and development planning?
3. What are the URLs to communication venues like IRC channels, Slack, Discourse, Telegram, mailing lists, Matrix, and other forums that the project uses?
4. (services) What are the URLs to monitoring resources like CI, metrics dashboard, site status, Pingdom, logs, and anything else for observing the health and status of the service?

#### Architecture
1. What are the major components, services, storage systems, queues, etc for the project?
2. What data does the project use and how does it flow through the system?
3. What languages, versions, and runtimes are used?
4. What infrastructure is used? How is it defined? Who is responsible?
5. Is there a system for authentication/authorization? How does it work? Who is responsible for the systems involved?

### Part 3: How is it maintained?

#### Code maintenance
1. What version control system is used?
2. Is there a primary repository? If so, where is it hosted?
3. What project workflow processes and tools exist?
4. Does the project practice continuous integration?

#### Quality assurance
1. What are the requirements for the project?
  1. Uptime requirements?
  2. Browser support matrix?
  3. API compatibility requirements?
  4. Etc.
2. What is the quality assurance story for the project and how does it ensure the requirements?
3. Where are the test suites? What do they test?
4. What's tested automatically? What's tested by hand? When are tests run?
5. Which linters are used? What do they lint? When is linting run?
6. What processes ensure dependencies are up-to-date?

#### Deployments/releases
1. How is the project deployed/released? Is the process written down? Who needs to be involved to do it? How long does it generally take?
2. How often is the project deployed/released? When was the last deploy/release?
3. Does the project practice continuous deployment?

#### Observability (services)
1. What observability is implemented in the service? (Logs, structured logs, metrics, alerts, notifications, dashboards, tracing, error reports, etc.)
2. What/How is system health monitored?
3. How do you learn about problems/incidents?
4. How do you know what "normal operation" is?

#### Data policies (services)
1. Capture: What data is captured by the system? Where is data stored? (records, backups, logs, metrics, records, etc) Where is personal data is captured? (ip addresses, history, credit cards, identifiers, etc)
2. Access: Who has access to the data? How is access granted/revoked? Does access expire automatically or is it manually maintained? Are there records of access requests?
3. Usage: What can people who have access to the data do with the data? Can it be combined with other data? Can it be exported to other systems? Can it be exported? Is it sent to other systems?
4. Retention: How long is data retained? Does it expire automatically?

#### Security
1. What processes watch for security issues in dependencies and dependencies of dependencies?
2. Is there a security policy for this project? Is it written down? Is the process working?

### Part 4: What is the current status?
1. What periodic maintenance is required for the project? Is it written down somewhere? When was it last performed?
2. When was the last deployment/release? What has changed since then? Is the project deployable/releasable now?
3. Are dependencies up-to-date? Are any of the dependencies in use obsolete, abandoned, or deprecated?
4. Are there things that are important or required, but not covered by tests?
5. When was the last security review done on the project? What was the outcome? Are there any security issues in the project? Are there security issues with dependencies? Should it have another security review?
6. When was the last risk assessment done? Something that would cover risks from the data stored, the access required, etc.
7. Are there any in-progress projects? Technical debt cleanup? Migrations? What state are they in? What's the urgency? What's the next steps?
8. What urgent things need to be done on this project?

#### Outcomes

##### An audit document
- I can refer to this document when other people ask me questions.
- I can use this document to update and improve existing project documentation which might be unmaintained or missing important things.
- I can show this document to my manager, co-workers, co-maintainers, and other people so they're familiar with the project.
- I can use this document as an example of the quality of work I do for future promotions.

##### A prioritized list of things to do next
- Some of the things will already be in an issue tracker. Some of the things will not be.
- I make sure the things I discover need to be done are all in the issue tracker and there's some rough idea of priority.
- I don't worry about capturing all the things that need to be done.
- Having a triaged list of issues enables me to know what to work on next.
