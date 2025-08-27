## Project Structure
```
src/
|-- config/              # Configuration files and environment variables
|-- controllers/         # Controller files to handle API requests
|-- middlewares/         # Custom Koa middlewares
|-- models/              # Database models (e.g., Mongoose models)
|-- routes/              # Router files defining API endpoints
|-- services/            # Business logic and service layer
|-- utils/               # Utility functions and helpers
|-- index.ts             # Application entry point
```

## Context

| Name   | Variable     | Source     | Value               |
| ------ | ------------ | ---------- | ------------------- |
| params | `ctx.params` | `:<param>` | `{<param> : value}` |
|        |              |            |                     |
|        |              |            |                     |
## Middleware

Basic Middleware Example

```typescript
router.use(async (ctx, next) => {
  console.log("Before..");

  await next();

  console.log("After!");
});
```

