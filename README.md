# @n8n-dev/n8n-nodes-amazonaws-devicefarm

![amazonaws-devicefarm Banner](banner.svg)

[![npm version](https://img.shields.io/npm/v/@n8n-dev/n8n-nodes-amazonaws-devicefarm.svg)](https://www.npmjs.com/package/@n8n-dev/n8n-nodes-amazonaws-devicefarm)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

---

**Stop writing amazonaws-devicefarm API integrations by hand.**

Every time you connect n8n to amazonaws-devicefarm, you waste hours mapping endpoints, defining parameters, and debugging schemas. You copy-paste from docs, fix edge cases, and pray nothing breaks.

**What if connecting n8n to amazonaws-devicefarm took 5 minutes, not half a day?**

This node gives you **1+ resources** out of the box: **Default**: with full CRUD operations, typed parameters, and zero manual configuration.

---

## What You Get

- **Zero boilerplate**: Resources, operations, and fields are pre-configured and ready to use
- **Full CRUD**: Create, read, update, and delete support where the API allows it
- **Typed parameters**: No more guessing field types
- **Built-in auth**: API key authentication, ready to go
- **Declarative**: Native n8n performance, no custom execute() overhead

---

## Install

```bash
npm install @n8n-dev/n8n-nodes-amazonaws-devicefarm
```

**Or in n8n:**
1. **Settings → Community Nodes → Install**
2. Search: `@n8n-dev/n8n-nodes-amazonaws-devicefarm`
3. Click **Install**

---

## Quick Start

1. Install the node (above)
2. Add credentials: **amazonaws-devicefarm API** → paste your API key
3. Drag the **amazonaws-devicefarm** node into your workflow
4. Pick a resource → pick an operation → done.

That's it. No configuration files. No code. It just works.

---

## Resources

<details>
<summary><b>Default</b> (77 operations)</summary>

- Post Create Device Pool
- Post Create Instance Profile
- Post Create Network Profile
- Post Create Project
- Post Create Remote Access Session
- Post Create Test Grid Project
- Post Create Test Grid URL
- Post Create Upload
- Post Create VPCE Configuration
- Post Delete Device Pool
- Post Delete Instance Profile
- Post Delete Network Profile
- Post Delete Project
- Post Delete Remote Access Session
- Post Delete Run
- Post Delete Test Grid Project
- Post Delete Upload
- Post Delete VPCE Configuration
- Post Get Account Settings
- Post Get Device
- Post Get Device Instance
- Post Get Device Pool
- Post Get Device Pool Compatibility
- Post Get Instance Profile
- Post Get Job
- Post Get Network Profile
- Post Get Offering Status
- Post Get Project
- Post Get Remote Access Session
- Post Get Run
- Post Get Suite
- Post Get Test
- Post Get Test Grid Project
- Post Get Test Grid Session
- Post Get Upload
- Post Get VPCE Configuration
- Post Install To Remote Access Session
- Post List Artifacts
- Post List Device Instances
- Post List Device Pools
- Post List Devices
- Post List Instance Profiles
- Post List Jobs
- Post List Network Profiles
- Post List Offering Promotions
- Post List Offering Transactions
- Post List Offerings
- Post List Projects
- Post List Remote Access Sessions
- Post List Runs
- Post List Samples
- Post List Suites
- Post List Tags For Resource
- Post List Test Grid Projects
- Post List Test Grid Session Actions
- Post List Test Grid Session Artifacts
- Post List Test Grid Sessions
- Post List Tests
- Post List Unique Problems
- Post List Uploads
- Post List VPCE Configurations
- Post Purchase Offering
- Post Renew Offering
- Post Schedule Run
- Post Stop Job
- Post Stop Remote Access Session
- Post Stop Run
- Post Tag Resource
- Post Untag Resource
- Post Update Device Instance
- Post Update Device Pool
- Post Update Instance Profile
- Post Update Network Profile
- Post Update Project
- Post Update Test Grid Project
- Post Update Upload
- Post Update VPCE Configuration

</details>

---

## Why This Node?

**Without this node:**
- Hours of manual API integration
- Copy-pasting from amazonaws-devicefarm docs
- Debugging auth, pagination, error handling
- Maintaining your own client code

**With this node:**
- Install → configure → use. 5 minutes.
- Auto-generated from the official amazonaws-devicefarm OpenAPI spec
- Always up to date when the API changes
- Native n8n performance

---

## Auto-Generated
This node was auto-generated from the official **amazonaws-devicefarm** OpenAPI specification using
[@n8n-dev/n8n-openapi-node-ultimate](https://github.com/kelvinzer0/n8n-openapi-node-ultimate),
then validated against the live API so you get accurate types and real parameters, not guesswork.

When the amazonaws-devicefarm API updates, this node updates too.

---

## Support This Project

If this node saved you hours of work, consider supporting continued development, new APIs, better error handling, and faster updates.

[![Keep It Moving.](https://crypto-donate.insidexofficial.workers.dev/eyJ0aXRsZSI6IktlZXAgSXQgTW92aW5nIiwiZGVzYyI6Ik9uZSBkZXZlbG9wZXIgYnVpbHQgYSB0b29sIHRoYXQgYXV0by1nZW5lcmF0ZXNcbm44biBub2RlcyBmcm9tIGFueSBPcGVuQVBJIHNwZWMuXG5cbllvdXIgZG9uYXRpb24gZnVuZHMgbmV3IGZlYXR1cmVzLCBtb3JlIEFQSSBzdXBwb3J0LFxuYW5kIGJldHRlciB0b29saW5nIGZvciBldmVyeSBkZXZlbG9wZXIgYWZ0ZXIgeW91LiIsInRhcmdldCI6NTAwMCwiYWRkcmVzc2VzIjp7ImV0aGVyZXVtIjoiMHhmMDU1NWQ0MGRiRkI0ZTNCZjA3MDQ0MjgyQjc4RjJmRTFmNTFFZjcyIiwic29sYW5hIjoiNlpEVk5BYmpZZExEcXo4cGt3VUNHYllaNVV3QlFranB0QzU1Wk5vTFcybVUifSwiZGlzY29yZCI6Imh0dHBzOi8vZGlzY29yZC5nZy9wdERaOGU0aDkzIn0/badge)](https://n8n-code.github.io/membership/#/eyJ0aXRsZSI6IktlZXAgSXQgTW92aW5nIiwiZGVzYyI6Ik9uZSBkZXZlbG9wZXIgYnVpbHQgYSB0b29sIHRoYXQgYXV0by1nZW5lcmF0ZXNcbm44biBub2RlcyBmcm9tIGFueSBPcGVuQVBJIHNwZWMuXG5cbllvdXIgZG9uYXRpb24gZnVuZHMgbmV3IGZlYXR1cmVzLCBtb3JlIEFQSSBzdXBwb3J0LFxuYW5kIGJldHRlciB0b29saW5nIGZvciBldmVyeSBkZXZlbG9wZXIgYWZ0ZXIgeW91LiIsInRhcmdldCI6NTAwMCwiYWRkcmVzc2VzIjp7ImV0aGVyZXVtIjoiMHhmMDU1NWQ0MGRiRkI0ZTNCZjA3MDQ0MjgyQjc4RjJmRTFmNTFFZjcyIiwic29sYW5hIjoiNlpEVk5BYmpZZExEcXo4cGt3VUNHYllaNVV3QlFranB0QzU1Wk5vTFcybVUifSwiZGlzY29yZCI6Imh0dHBzOi8vZGlzY29yZC5nZy9wdERaOGU0aDkzIn0)

---

## License

MIT © [kelvinzer0](https://github.com/n8n-code)
