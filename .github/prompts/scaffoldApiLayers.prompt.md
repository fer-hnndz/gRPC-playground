---
name: scaffoldApiLayers
description: Implement complete API architecture for database models following existing project structure
argument-hint: List of models to implement (e.g., "products, orders")
---

Following the existing project structure, implement complete API layers for the specified database models.

For each model:

1. **Controller** - Create in `/controllers/[model]-controller.ts`:

   - Implement all CRUD operations with proper validation
   - Use Zod schemas for request validation
   - Return appropriate HTTP status codes
   - Handle error cases

2. **Types** - Create in `/controllers/types/[model].types.ts`:

   - Define query parameter interfaces
   - Match expected string types for query params

3. **Schemas** - Create in `/schemas/[model].schema.ts`:

   - Create Zod validation schemas for queries and mutations
   - Export TypeScript types inferred from schemas
   - Include all necessary constraints (min, max, optional, etc.)

4. **Helpers** - Create in `/helpers/[model].mappers.ts`:

   - Implement mapper functions to convert schemas to repository filters
   - Maintain type safety throughout

5. **Router** - Create in `/routers/[model]-router.ts`:

   - Define all REST endpoints
   - Connect routes to controller functions
   - Follow RESTful conventions
   - Do NOT include OpenAPI/Scalar documentation comments

6. **Integration** - Update main application file:
   - Import the new router
   - Mount router at appropriate path

Requirements:

- Analyze the database schema to understand field types and relationships
- Follow the exact code style and patterns present in existing similar files
- Respect all type definitions from database schema
- Create files directly in the workspace, do not provide code snippets
- Implement files in batches as specified (e.g., 2 at a time)
- Only proceed to next batch after confirmation

Examine existing implementations to understand:

- Naming conventions
- Import path aliases
- Service/repository injection patterns
- Response formatting
- Error handling approach
