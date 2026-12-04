# Event Management API

Node.js 20+ / Express 5 / Mongoose / Joi / Swagger UI. Local development only; no authentication is included. The server listens on loopback by default.

## Run on Windows or Linux
1. Install Node.js 20+ and MongoDB Community Server. Start your local MongoDB service (default port 27017). On Windows, if installed as a service, run `Start-Service MongoDB` in administrator PowerShell if needed. On Linux with systemd, use `sudo systemctl start mongod` if that service is installed.
2. Open a terminal in this project directory and run `npm install`.
3. The included `.env` already targets `mongodb://127.0.0.1:27017/event_management`. Adjust if needed. MongoDB creates the database on the first write. Do not commit real credentials.
4. Run `npm run dev` (auto-reload) or `npm start`.
5. Open http://localhost:4000/api-docs and use Try it out. Raw OpenAPI: http://localhost:4000/api-docs.json.

## Test workflow
Create with POST, copy `data._id`, GET details, PUT with the complete editable payload, PATCH publish, PATCH unpublish, and GET list. PATCH requests need no body. List supports `?page=1&limit=10&status=published` (status optional; default list includes drafts). Run `npm test` for validation unit tests after dependency installation.

Example POST and PUT JSON:
```json
{
  "title": "Technology Conference",
  "description": "Annual networking event",
  "location": "New Delhi",
  "startDate": "2027-02-15T09:00:00+05:30",
  "endDate": "2027-02-15T18:00:00+05:30",
  "capacity": 200
}
```

Title, location and dates are required. Description and capacity are optional; PUT resets omitted optional fields to defaults. New events are drafts; publication changes only status and publishedAt. Unpublish returns to draft and clears publishedAt. Repeated status requests are safe in normal sequential use. Invalid input returns 400, missing events 404, creation 201. No delete endpoint was requested.

## Layout
`src/config` database connection; `models` Mongoose schema; `validators` Joi schemas; `middleware` validation and errors; `services` database operations; `controllers` HTTP responses; `routes` endpoints; `docs` OpenAPI definitions; `app.js` Express configuration; `server.js` startup; `test` validation unit tests.

Before production, add authentication, role-based authorization, deployment-specific network/TLS settings and database backups. This archive does not include node_modules or a lockfile. The creation environment could not reach npm, so dependency installation and live MongoDB/Swagger testing must be performed locally. JavaScript syntax and OpenAPI endpoint coverage were checked during packaging.
