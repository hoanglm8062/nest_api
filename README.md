# Local Development Setup

## Quick Start

```bash
# Start PostgreSQL in Docker
npm run db:start

# Start NestJS API locally
npm install
npm run start:dev
```

## Services

- **API**: http://localhost:3000
- **Swagger UI**: http://localhost:3000/api
- **PostgreSQL**: localhost:5433 (in Docker)

## Environment Variables

```env
# Database
DB_HOST=localhost
DB_PORT=5433
DB_USERNAME=postgres
DB_PASSWORD=postgres
DB_DATABASE=nest_api
DATABASE_URL=postgresql://postgres:postgres@localhost:5433/nest_api

# NestJS
PORT=3000
NODE_ENV=development
```

## Available Scripts

```bash
# Database commands
npm run db:start    # Start PostgreSQL in Docker
npm run db:stop     # Stop PostgreSQL
npm run db:logs     # View PostgreSQL logs

# Development commands
npm run start:dev   # Start API with hot reload
npm run start:debug # Start API in debug mode
npm run build       # Build the application
```

## Workflow

1. Start database: `npm run db:start`
2. Start API: `npm run start:dev`
3. Stop database: `npm run db:stop`

## Benefits

- Fast development with hot reload
- Isolated database environment
- No Docker build times for API
- Simple configuration
