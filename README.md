# DataSalud

A monorepo for the DataSalud project using Bun workspaces.

## Structure

```
datasalud/
├── packages/
│   ├── backend/     # @datasalud/backend - Hono API server
│   └── frontend/    # @datasalud/frontend - React frontend
├── package.json     # Root workspace configuration
└── bun.lock
```

## Getting Started

### Install dependencies

```bash
bun install
```

This will install all dependencies for all workspaces.

### Development

Run the backend:

```bash
bun run dev:backend
```

Run the frontend:

```bash
bun run dev:frontend
```

Or run directly from a package:

```bash
cd packages/backend
bun run dev
```

### Adding dependencies

To add a dependency to a specific package:

```bash
cd packages/backend
bun add <package-name>
```

To add a workspace dependency (e.g., backend depends on a shared package):

```json
{
  "dependencies": {
    "@datasalud/shared": "workspace:*"
  }
}
```
