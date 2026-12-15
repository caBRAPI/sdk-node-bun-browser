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
import { caBRAPI, CoreClient } from '@cabrapi/sdk';

// Shorthand
const client = new caBRAPI('SUA_API_KEY');

// Or with CoreClient.Options
const clientWithOptions = new caBRAPI(
  new CoreClient.Options()
    .apiKey('SUA_API_KEY')
    .baseURL('https://api.cabrapi.com.br')
);
```

### Without API key (public endpoints)

```typescript
import { caBRAPI } from '@cabrapi/sdk';

const client = new caBRAPI();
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

| Method | Description |
|--------|-------------|
| `new CoreClient.Options(apiKey?)` | Creates a client options instance (optional API key) |
| `.apiKey('...')` | 🔑 API key for authenticated requests |
| `.baseURL('...')` | Custom base URL (e.g., local environment) |

## 📌 Requirements

| Environment | Version |
|-------------|---------|
| **Node.js** | `>= 22.18.0` |
| **Browsers** | ES2020+ |
| **TypeScript** | Native support ✅ |
