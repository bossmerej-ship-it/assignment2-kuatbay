# Assignment 2: Courses API with Express

The API from Assignment 1, rebuilt with Express 5 and an MVC structure. Data is stored in `data/courses.json`.

- **Full name:** Kuatbay Merey
- **Group:** SE-2537
- **Last digit of student ID:** 6
- **Variant:** 6, Courses, `/api/courses`, filter by `level`

## Install and run

Requires Node.js 22 or newer.

```bash
npm install
npm start      # normal start
npm run dev    # restarts when code changes
```

The server uses `PORT`, or 3000 if it is not set.

## Course fields

| Field | Type | Required |
| --- | --- | --- |
| `title` | non-empty string | yes |
| `instructor` | non-empty string | yes |
| `level` | `beginner` / `intermediate` / `advanced` | yes |
| `credits` | integer, 1 to 10 | no |

The server sets `id`, `createdAt` and `updatedAt`.

## Endpoints

| Method | Path | Action | Success | Errors |
| --- | --- | --- | --- | --- |
| GET | `/` | API info | 200 | |
| GET | `/api/courses` | List courses, optional `?level=beginner` | 200 | |
| GET | `/api/courses/:id` | Get one course | 200 | 404 |
| POST | `/api/courses` | Create a course | 201 + `Location` | 400 |
| PUT | `/api/courses/:id` | Replace a course | 200 | 400, 404 |
| PATCH | `/api/courses/:id` | Change only the sent fields | 200 | 400, 404 |
| DELETE | `/api/courses/:id` | Delete a course | 204 | 404 |

An unsupported method returns 405 with an `Allow` header. An unknown path returns 404.

## Architecture

Every request first goes through the middleware in `app.js`: request ID, logger and `express.json()`. Then the router in `src/routes` finds the controller by path and method, and for POST, PUT and PATCH it runs the validation middleware first. The controller reads `req`, calls the model and sends the JSON response. The model is the only layer that works with the file, and it also keeps the validation rules. If something throws an error, Express passes it to the error handler, which is registered last.

## What Express replaced

1. Matching the path and method by hand in `router.js`: now `express.Router()`.
2. Getting `:id` from the URL with my own `matchPath`: now `req.params`.
3. Parsing the query with `new URL()`: now `req.query`.
4. Reading the body from the stream and calling `JSON.parse`: now `express.json()`.
5. My `sendJson` function with `writeHead` and `end`: now `res.status().json()`.
6. The `try/catch` around every request in `server.js`: now the error-handling middleware.

## Postman

Import `postman/assignment2.postman_collection.json` and run the requests in order. "Create course" saves the new id for the next requests.

