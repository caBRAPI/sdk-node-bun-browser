# @caBRAPI/sdk-node-bun-browser

## 📋 Overview

The `@cabrapi/sdk` provides a unified and typed interface for communicating with the caBRAPI services across Node.js, Bun, and Browser environments.

## 📦 Installation

```bash
npm install @cabrapi/sdk
```

## 🚀 Usage

### With API key

```typescript
import { caBRAPI, CoreClient } from "@cabrapi/sdk";

// Shorthand
const client = new caBRAPI("SUA_API_KEY");

// Or with CoreClient.Options
const clientWithOptions = new caBRAPI(
  new CoreClient.Options()
    .apiKey("SUA_API_KEY")
    .baseURL("https://api.cabrapi.com.br"),
);
```

### Without API key (public endpoints)

```typescript
import { caBRAPI } from "@cabrapi/sdk";

const client = new caBRAPI();
```

### Affiliates

```typescript
import { caBRAPI } from "@cabrapi/sdk";

const client = new caBRAPI("SUA_API_KEY");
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

### ☁️ CDN

> Use directly in the browser without build tools.

```html
<script type="module">
  import { caBRAPI } from 'https://cdn.jsdelivr.net/npm/@cabrapi/sdk/dist/index.js';

  const client = new caBRAPI();
</script>
```

## ⚙️ Configuration

### Options builder

| Method                            | Description                                          |
| --------------------------------- | ---------------------------------------------------- |
| `new CoreClient.Options(apiKey?)` | Creates a client options instance (optional API key) |
| `.apiKey('...')`                  | 🔑 API key for authenticated requests                |
| `.baseURL('...')`                 | Custom base URL (e.g., local environment)            |

## 📌 Requirements

| Environment    | Version           |
| -------------- | ----------------- |
| **Node.js**    | `>= 22.18.0`      |
| **Browsers**   | ES2020+           |
| **TypeScript** | Native support ✅ |
