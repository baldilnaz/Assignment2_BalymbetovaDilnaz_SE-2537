# Assignment 2 — Songs API

**Student:** Balymbetova Dilnaz  
**Group:** SE-2537  
**Last digit of Student ID:** 7  
**Variant:** 7 — Songs

## Installation and running
Requires Node.js 22 or newer and npm.

```bash
npm install
npm start
```
For Windows PowerShell, if npm scripts are blocked:

npm.cmd install
npm.cmd start

Development mode: `npm run dev`. The default port is 3000; set `PORT` to override it.

## Endpoints

| Method | Path | Success |
|---|---|---|
| GET | `/` | 200 API info |
| GET | `/api/songs` | 200 list |
| GET | `/api/songs?artist=Billie%20Eilish` | 200 filtered list |
| GET | `/api/songs/:id` | 200 song |
| POST | `/api/songs` | 201 + Location |
| PUT | `/api/songs/:id` | 200 replaced song |
| PATCH | `/api/songs/:id` | 200 updated song |
| DELETE | `/api/songs/:id` | 204 empty body |

## Validation and responses
`title`, `artist`, `genre` must be non-empty strings; `durationSec` must be a positive integer. POST and PUT require all four fields; PATCH requires at least one valid field and validates only supplied song fields. Server-managed fields are ignored in input. Artist filtering is case-insensitive. Single records use `{ "data": ... }`; lists use `{ "count": n, "data": [...] }`. Errors use `{ "error": { "status": n, "message": "..." } }`, with details for validation and requestId for 500 errors. Unsupported methods return 405 and Allow; unknown routes and missing songs return 404.

## Architecture
Each request passes through request ID, logger and JSON parsing middleware before reaching the router. The router maps the HTTP method and path to validation middleware when required and then to a controller. The controller calls the model, which validates song fields and reads or writes the JSON file asynchronously. The controller sends the JSON response, and unhandled errors reach the centralized error handler registered last.

## What Express replaced
- Manual HTTP server creation with `app.listen()`.
- Manual method and path matching with `express.Router()` and `router.route()`.
- Manual URL and query parsing with `req.params` and `req.query`.
- Manual request stream reading and JSON parsing with `express.json()`.
- Manual response headers and serialization with `res.set()`, `res.status()` and `res.json()`.
- Manual async error forwarding with Express 5 promise rejection handling.

## Postman
Import `postman/assignment2.postman_collection.json`. Run the requests in order: the create request saves the new song ID for update and delete requests. The original five sample songs are not modified by the collection.

## AI usage statement
AI was used to analyze the assignment requirements, migrate the Assignment 1 code to Express and MVC and assist with code review and debugging.
