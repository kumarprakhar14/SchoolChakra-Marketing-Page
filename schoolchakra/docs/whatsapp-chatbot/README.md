# SchoolChakra WhatsApp Chatbot — Versioned Specs

This directory tracks versioned **Persona** and **Knowledge Base** documents for the SchoolChakra first-touch WhatsApp chatbot.

## Current Active Versions

| Component | Active Version | File | Summary |
|---|---|---|---|
| **Persona & System Prompt** | `v2.0` | [persona/v2.md](./persona/v2.md) | First-touch responder persona, business/product awareness, tone, strict operational boundaries, and Guided Action & Link Playbook. |
| **Public Knowledge Base** | `v2.0` | [knowledge-base/v2.md](./knowledge-base/v2.md) | Consolidated public website directory, all 6 product modules, 4 role workspaces & permission matrix, onboarding, pilot/pricing, security, 44 FAQs, official links, and guided next-step playbook. |

---

## Directory Structure

```text
whatsapp-chatbot/
├── README.md
├── persona/
│   ├── v1.md
│   └── v2.md
└── knowledge-base/
    ├── v1.md
    └── v2.md
```

## Version History

* **v2.0 (`2026-12-03`):** Added explicit Cal.com booking URL (`https://app.cal.com/schoolchakra`), role-specific Help Center URLs, and the Guided Action & Link Playbook so the agent proactively routes users with exact links and step-by-step instructions.
* **v1.0 (`2026-12-03`):** Initial awareness-only persona and consolidated public FAQ/product knowledge base.
