# Assignment 3 — Angular API Frontend

This frontend calls `http://localhost:8080/api/students` using Angular `HttpClient`.

## Run
Start PostgreSQL and the Spring Boot backend first. Then:
```bash
npm install
npm start
```
Visit `http://localhost:4200`.

## Notes
- HTTP calls return Observables; this app subscribes to each request.
- Search filters the records currently loaded from the API.
- The backend must allow the Angular development origin (`http://localhost:4200`) through CORS.
- If the API URL or frontend port changes, update the service URL and backend CORS configuration.
