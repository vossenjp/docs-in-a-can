---
title: Sample Mermaid Diagrams
tags:
- Diagrams
- Mermaid
---
## Introduction

Sample [Mermaid](https://github.com/mermaid-js/mermaid) diagrams.  Sadly, [Graphviz](http://graphviz.org/) is not supported out-of-the-box, and so far I haven't gotten around to adding that.

To see the Mermaid code, see the [Markdown](?format=markdown) code for this page.  Also, you can't name the directory `mermaid` or `Mermaid`, ask me how I know that.

### Flowcharts

From: <https://towardsdatascience.com/mermaid-create-diagrams-quickly-and-effortlessly-d236e23d6d58?gi=99f7a179b7f9>

```mermaid
graph TD
    A{Does your flowchart have arrows?} --> B[No]
    A --> C[yes]
    B --> D(Add them already)
    C --> E(Yay, what a great flowchart!)
    D -.->|you can even add text to them| A
```

```mermaid
graph TD
    A-->B
    A-->C
    B-->D
    C-->D
```

### Read-only Friday

From <https://github.blog/2022-02-14-include-diagrams-markdown-files-mermaid/>

```mermaid
flowchart TD
    A[Deploy to production?] --> B{Is it read-only Friday?}
    B -- Yes --> C[Do not deploy!]
    B -- No  --> D[OK to deploy]
    C --> E(Enjoy your weekend!)
    D --> E(Enjoy your weekend!)
```

### Git Demo

From: <https://mermaid-js.github.io/mermaid/#/gitgraph>

```mermaid
gitGraph
   commit
   commit
   branch develop
   checkout develop
   commit
   commit
   checkout main
   merge develop
   commit
   commit
```

### Boiler

Sadly, from my previous HVAC boiler.

```mermaid
flowchart TD
    title[<u>HVAC Boiler Flowchart</u>]

    %% Best I could figure out for having a place to write down errors
    title --- Start
    title ---- Docs
    %% Links don't have IDs so this is the only way to style them, but FRAGILE!!!
    linkStyle 0 stroke-width:0px
    linkStyle 1 stroke-width:0px

    Start(("No hot \n water"))
    Error{"Flashing \n red 'E nn'"}
    Reset["Write down date, time, and error, \n then hit the reset button"]
    Fixed1{"Did that fix it?"}
    Bounce["Turn it off and back on \n via green power button \n and wait a minute"]
    Fixed2{"Did that fix it?"}
    Wait10["Write down error, \n wait 10 minutes, \n then hit reset button"]
    Fixed3{"Did that fix it?"}
    Hot_Water["Use hot water"]
    Finished(("Finished."))

    Start           --> Error
    Error      -- N --> Finished
    Error      -- Y --> Reset
    Reset           --> Fixed1
    Fixed1     -- Y --> Finished
    Fixed1     -- N --> Bounce
    Bounce          --> Fixed2
    Fixed2     -- Y --> Finished
    Fixed2     -- N --> Wait10
    Wait10          --> Fixed3
    Fixed3     -- Y --> Hot_Water
    Fixed3     -- N --> Finished
    Hot_Water       --> Finished

    %% Power buttons at the bottom, manually draw lines to buttons
    B_Power["Power Button"]
    B_Spacer["Use Up Lots of space, space, space, space, space"]
    B_Reset["Reset Button"]
    Finished --- B_Power
    Finished --- B_Spacer
    Finished --- B_Reset
    style B_Spacer color:#FFFFFF, fill:#FFFFFF, stroke:#FFFFFF;
    %% Links don't have IDs so this is the only way to style them, but FRAGILE!!!
    linkStyle 15 stroke-width:0px
    linkStyle 16 stroke-width:0px
    linkStyle 17 stroke-width:0px

    subgraph Docs [Write Down Errors!]
        direction LR
        style Docs color:#FFFFFF, fill:#FFFFFF, stroke:#FFFFFF;
        Doc_Date["<u>Date</u>"]
        Doc_Time["<u>Time</u>"]
        Doc_Error["<u>Error Code</u>"]
        style Doc_Date fill:#FFFFFF, stroke:#FFFFFF;
        style Doc_Time fill:#FFFFFF, stroke:#FFFFFF;
        style Doc_Error fill:#FFFFFF, stroke:#FFFFFF;
        Doc_Date ---- Doc_Time ---- Doc_Error
        linkStyle 18 stroke-width:0px
        linkStyle 19 stroke-width:0px
    end
```
