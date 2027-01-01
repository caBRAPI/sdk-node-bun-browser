<div align="center">
  <h1>@cabrapi/sdk</h1>
  <p>Official, zero-dependency TypeScript SDK for caBRAPI across Node.js, Bun, and Browser environments.</p>

  <p>
    <a href="https://www.npmjs.com/package/@cabrapi/sdk">
      <img src="https://img.shields.io/badge/npm-@cabrapi%2Fsdk%20v1.2.0-cb3837?logo=npm&logoColor=white" alt="npm @cabrapi/sdk" />
    </a>
    <img src="https://img.shields.io/badge/Node.js-%3E%3D22.18.0-339933?logo=nodedotjs&logoColor=white" alt="Node.js >= 22.18.0" />
    <img src="https://img.shields.io/badge/TypeScript-Native-3178c6?logo=typescript&logoColor=white" alt="TypeScript Native" />
    <img src="https://img.shields.io/badge/Format-ESM%20%7C%20CJS-0ea5e9" alt="ESM | CJS" />
    <a href="https://opensource.org/licenses/Apache-2.0">
      <img src="https://img.shields.io/badge/License-Apache%202.0-22d3ee" alt="Apache 2.0 License" />
    </a>
  </p>
</div>

## Table of Contents

- [Overview & Architecture](#overview--architecture)
- [Installation](#installation)
- [Usage](#usage)
- [Configuration](#configuration)
- [Available Modules](#available-modules)
- [Requirements](#requirements)
- [Development & Build](#development--build)
- [License](#license)

## Overview & Architecture

`@cabrapi/sdk` provides a unified, strongly typed interface for communicating with **caBRAPI** services across **Node.js**, **Bun**, and modern **Browsers**. It ships dual ESM/CJS bundles with full TypeScript definitions and zero runtime dependencies.

```mermaid
flowchart LR
    Runtime[Node.js · Bun · Browser] --> Client[caBRAPI Client]
    Client --> Core[CoreClient<br/>Auth &amp; Fetch Transport]
    Core --> Modules[Resource Modules<br/>stores · products · categories<br/>coupons · affiliates · payments<br/>pages · webhooks]
    Modules -->|HTTPS / JSON| API[caBRAPI API<br/>api.cabrapi.com.br]
```

## Installation

### Package Manager

```bash
npm install @cabrapi/sdk
```

### CDN (Browser ESM)

Use directly in the browser without build tools:

```html
<script type="module">
  import { caBRAPI } from "https://cdn.jsdelivr.net/npm/@cabrapi/sdk/dist/index.js";

  const client = new caBRAPI();
</script>
```

## Usage

### Initialize with API Key

```typescript
import { caBRAPI, CoreClient } from "@cabrapi/sdk";

// Shorthand
const client = new caBRAPI("YOUR_API_KEY");

// Or with CoreClient.Options
const clientWithOptions = new caBRAPI(
  new CoreClient.Options()
    .apiKey("YOUR_API_KEY")
    .baseURL("https://api.cabrapi.com.br"),
);
```

### Initialize without API Key (Public Endpoints)

```typescript
import { caBRAPI } from "@cabrapi/sdk";

const client = new caBRAPI();
```

### Affiliates Example

```typescript
import { caBRAPI } from "@cabrapi/sdk";

const client = new caBRAPI("YOUR_API_KEY");
const storeId = "store-uuid";

// List affiliates with filters, pagination, and optional statistics/metrics
const { affiliates, pagination } = await client.affiliates.get(storeId, {
  status: "ativo",
  statistics: true,
  from: "2026-12-01",
  to: "2026-12-16",
  page: 1,
  limit: 20,
});

// Cursor-based pagination
if (pagination.hasMore && pagination.nextCursor) {
  const nextPage = await client.affiliates.get(storeId, {
    cursor: pagination.nextCursor,
    limit: 20,
  });
}

// Create an affiliate with commission rules
const created = await client.affiliates.post(storeId, {
  name: "Maria Silva",
  email: "maria@example.com",
  code: "maria-silva",
  commissionRules: [
    { type: "PRODUCT", targetId: "product-uuid", commission: 20, position: 0 },
    { type: "DEFAULT", commission: 10, position: 1 },
  ],
});

// Update an affiliate (e.g., pause)
await client.affiliates.put(storeId, created.affiliate.id, {
  status: "inativo",
});

// Delete a paused affiliate (after the 7-day pause period)
await client.affiliates.delete(storeId, created.affiliate.id);

// Track a referral click (public endpoint, no API key required)
const publicClient = new caBRAPI();
await publicClient.affiliates.trackClick(storeId, { ref: "maria-silva" });
```

## Configuration

### `CoreClient.Options` Builder

| Method | Description |
| :--- | :--- |
| `new CoreClient.Options(apiKey?)` | Creates a client options instance with an optional API key |
| `.apiKey(key)` | Sets the API key used for authenticated requests |
| `.baseURL(url)` | Overrides the default API base URL (e.g., for local development) |

## Available Modules

| Module | Property | Class |
| :--- | :--- | :--- |
| **Stores** | `client.stores` | `Stores` |
| **Products** | `client.products` | `Products` |
| **Categories** | `client.categories` | `Categories` |
| **Coupons** | `client.coupons` | `Coupons` |
| **Affiliates** | `client.affiliates` | `Affiliates` |
| **Payments** | `client.payments` | `Payments` |
| **Pages** | `client.pages` | `Pages` |
| **Webhooks** | `client.webhooks` | `Webhooks` |

## Requirements

| Environment | Version |
| :--- | :--- |
| **Node.js** | `>= 22.18.0` |
| **Browsers** | ES2020+ |
| **TypeScript** | Native support |

## Development & Build

```bash
git clone https://github.com/caBRAPI/sdk-node-bun-browser.git
cd sdk-node-bun-browser
npm install
```

### Scripts

| Command | Description |
| :--- | :--- |
| `npm run build` | Builds ESM, CJS, and `.d.ts` outputs via `tsdown` |
| `npm run dev` | Watches source files and rebuilds automatically |
| `npm run test` | Builds the package and runs `node --test tests/*.test.mjs` |
| `npm run check` | Runs Biome lint and format checks with auto-fix |
| `npm run lint` | Runs Biome linter with auto-fix |
| `npm run format` | Formats source files with Biome |

## License

This project is licensed under the **Apache License 2.0**. See [LICENSE](LICENSE) for details.
