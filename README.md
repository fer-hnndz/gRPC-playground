# gRPC Playground

A microservices-based e-commerce system demonstrating gRPC communication between a Node.js orders API and a Python user authentication service.

## Project Overview

This project implements a distributed e-commerce backend with two main services:

- **orders-api**: A Node.js/Express REST API for managing products, orders, payments, and shipments
- **user-api**: A Python gRPC service handling user authentication and registration

## Architecture

### System Design

The system consists of two independent services that communicate via gRPC:

**Client -> orders-api (Node.js REST API) -> user-api (Python gRPC Service)**

- **orders-api** exposes REST endpoints for all e-commerce operations
- **user-api** handles authentication through gRPC
- Each service has its own database (SQLite)
- When authentication is needed, orders-api calls user-api via gRPC

### orders-api Architecture

The orders-api follows a layered architecture pattern:

**Controllers -> Services -> Repositories -> Database (SQLite)**

**Key Components:**

- **Controllers**: Handle HTTP requests/responses ([orders-api/src/controllers/](orders-api/src/controllers/))
- **Services**: Implement business logic ([orders-api/src/services/](orders-api/src/services/))
- **Repositories**: Abstract data access with SQLite implementation ([orders-api/src/repos/](orders-api/src/repos/))
- **Schemas**: Zod validation schemas ([orders-api/src/schemas/](orders-api/src/schemas/))
- **Routers**: Express route definitions ([orders-api/src/routers/](orders-api/src/routers/))
- **Helpers**: Mappers and utility functions ([orders-api/src/helpers/](orders-api/src/helpers/))

**Entity Relationships:**

- Products -> OrderItems -> Orders
- Orders -> Payments
- Orders -> Shipments
- Users -> Orders (via user_id)
- Users -> CartItems (shopping carts)

### user-api Architecture

The user-api is a gRPC service built with Python:

**gRPC Server -> Service Handlers -> Helper Functions -> Database**

**Key Components:**

- **gRPC Server**: Implements UserService with Login and Register methods
- **Service Handlers**: Process authentication requests ([user-api/src/grpc_server/services_pb2_grpc.py](user-api/src/grpc_server/services_pb2_grpc.py))
- **Helpers**: Password hashing/verification, session token generation
- **Proto Definitions**: Service contracts defined in [user-api/protos/services.proto](user-api/protos/services.proto)

### Communication Flow

1. Client sends authentication request to orders-api REST endpoint (POST /login or /register)
2. orders-api forwards credentials to user-api via gRPC call
3. user-api validates credentials, generates session token
4. user-api returns user data + token to orders-api
5. orders-api returns response to client

## Prerequisites

- **Node.js** 18+ and npm/yarn
- **Python** 3.10+
- **uv** (Python package manager) - [Install uv](https://docs.astral.sh/uv/getting-started/installation/)

## Getting Started

### 1. Setup user-api (Python gRPC Service)

```bash
cd user-api

# Install dependencies with uv
uv sync

# Run the gRPC server
uv run src/run_grpc.py
```

The gRPC server will start on **port 50051**.

### 2. Setup orders-api (Node.js REST API)

```bash
cd orders-api

# Install dependencies
npm install
# or
yarn install

# Create .env file if needed
cp .env.example .env

# Configure database URL in .env
# DATABASE_URL=sqlite:///path/to/your/database.db

# Run database migrations (if needed)
npx drizzle-kit push

# Start development server
npm run dev
# or
yarn dev
```

The REST API will start on **port 3000** (default).

## API Documentation

Once the orders-api is running, access the interactive API documentation at:

- **Scalar UI**: http://localhost:3000/scalar
- **OpenAPI Spec**: http://localhost:3000/openapi.json

## Development

### orders-api Scripts

```bash
npm run dev      # Start development server with hot reload
npm run build    # Build TypeScript to JavaScript
npm run start    # Run production build
```

### Project Structure

```
grpc-playground/
├── orders-api/               # Node.js REST API service
│   ├── src/
│   │   ├── controllers/      # HTTP request handlers
│   │   ├── services/         # Business logic
│   │   ├── repos/            # Data access layer
│   │   │   └── abstract/     # Repository interfaces
│   │   ├── schemas/          # Zod validation schemas
│   │   ├── routers/          # Express routes
│   │   ├── helpers/          # Mappers and utilities
│   │   ├── protos/           # Generated gRPC types
│   │   ├── db/               # Database config & schema
│   │   └── index.ts          # Application entry point
│   ├── package.json
│   ├── tsconfig.json
│   ├── drizzle.config.ts
│   └── openapi.json
│
└── user-api/                 # Python gRPC service
    ├── src/
    │   ├── grpc_server/      # gRPC service implementation
    │   ├── helpers/          # Auth utilities
    │   └── run_grpc.py       # Server entry point
    ├── protos/
    │   └── services.proto    # gRPC service definitions
    └── pyproject.toml
```

## License

MIT License - see [LICENSE](LICENSE) file for details.
