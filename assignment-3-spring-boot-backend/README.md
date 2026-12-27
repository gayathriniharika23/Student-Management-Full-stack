# Assignment 3 — Spring Boot REST API + PostgreSQL

## Requirements
- JDK 17+
- Maven
- PostgreSQL

## Database setup
Create the database:
```sql
CREATE DATABASE student_management;
```
Set your local database credentials in environment variables, or edit `src/main/resources/application.properties` locally:
- `DB_USERNAME`
- `DB_PASSWORD`

Do not commit real passwords.

## Run
```bash
mvn spring-boot:run
```
Server: `http://localhost:8080`

## API endpoints
| Method | URL | Purpose |
|---|---|---|
| POST | `/api/students` | Create |
| GET | `/api/students` | List all |
| GET | `/api/students/{id}` | Get one |
| PUT | `/api/students/{id}` | Update |
| DELETE | `/api/students/{id}` | Delete |

### Example POST JSON
```json
{
  "fullName": "Rahul Sharma",
  "email": "rahul@example.com",
  "course": "Java",
  "age": 22
}
```

## Test with Postman
1. POST a student.
2. GET all students.
3. GET the returned ID.
4. PUT updated student details.
5. DELETE that ID.
6. Try a missing ID and invalid email/age.

The entity uses JPA mapping. Spring Data `JpaRepository` handles persistence; records remain in PostgreSQL after restarting the server.
