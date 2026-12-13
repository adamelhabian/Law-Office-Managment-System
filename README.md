# Law Office Management System

## 1. Project Overview

A simple web application designed to help law offices manage their daily operations.

The system allows the office to manage clients, lawyers, legal cases, and appointments in one place.

## 2. Technologies Used

| Technology   | Purpose                                |
| ------------ | -------------------------------------- |
| HTML         | Build web pages                        |
| CSS          | Style the user interface               |
| JavaScript   | Handle user interactions               |
| PHP          | Handle backend logic                   |
| PostgreSQL   | Store application data                 |
| Supabase     | Provide the shared PostgreSQL database |
| PDO          | Connect PHP to PostgreSQL              |
| Git & GitHub | Version control and teamwork           |

## 3. Project Structure

```text
project/
│
├── frontend/
│   ├── index.html
│   ├── clients.html
│   ├── cases.html
│   └── assets/
│       ├── css/
│       │   └── style.css
│       ├── js/
│       │   └── main.js
│       └── images/
│
├── backend/
│   ├── config/
│   │   └── database.php
│   │
│   ├── models/
│   │   ├── Client.php
│   │   ├── Lawyer.php
│   │   ├── CaseModel.php
│   │   └── Appointment.php
│   │
│   ├── controllers/
│   │   ├── DashboardController.php
│   │   ├── ClientController.php
│   │   ├── LawyerController.php
│   │   ├── CaseController.php
│   │   └── AppointmentController.php
│   │
│   ├── tests/
│   │   ├── test_models.php
│   │   └── test_crud.php
│   │
│   └── index.php
│
├── database/
│   └── schema.sql
│
├── .env
├── .env.example
├── .gitignore
└── README.md
```

## 4. Architecture

The project follows a simple MVC architecture.

- **Model:** Handles database queries and operations.
- **View:** Displays the frontend interface.
- **Controller:** Handles requests, application logic, and communicates with Models.

The frontend communicates with the PHP backend through HTTP requests.

## 5. Database Design

The project uses a PostgreSQL database hosted on Supabase.

It contains four main tables:

### Clients

Stores client information.

| Column     | Description          |
| ---------- | -------------------- |
| id         | Unique client ID     |
| name       | Client name          |
| phone      | Client phone number  |
| email      | Client email         |
| address    | Client address       |
| created_at | Record creation date |

### Lawyers

Stores information about the lawyers working in the office.

| Column         | Description          |
| -------------- | -------------------- |
| id             | Unique lawyer ID     |
| name           | Lawyer name          |
| phone          | Lawyer phone number  |
| email          | Lawyer email         |
| specialization | Legal specialization |
| created_at     | Record creation date |

### Cases

Stores legal case information.

| Column      | Description                     |
| ----------- | ------------------------------- |
| id          | Unique case ID                  |
| title       | Case title                      |
| description | Case details                    |
| status      | Pending, In Progress, or Closed |
| case_date   | Case date                       |
| client_id   | Related client ID               |
| lawyer_id   | Responsible lawyer ID           |
| created_at  | Record creation date            |

### Appointments

Stores appointments between clients and lawyers.

| Column           | Description                        |
| ---------------- | ---------------------------------- |
| id               | Unique appointment ID              |
| client_id        | Related client ID                  |
| lawyer_id        | Related lawyer ID                  |
| case_id          | Related case ID (optional)         |
| appointment_date | Appointment date                   |
| appointment_time | Appointment time                   |
| status           | Scheduled, Completed, or Cancelled |
| created_at       | Record creation date               |

### Database Relationships

- One client can have many cases.
- One lawyer can handle many cases.
- One client can have many appointments.
- One lawyer can have many appointments.
- One case can have many appointments.
- An appointment can exist without a related case.

Foreign keys maintain relationships between the tables.

### Important Database Rules

- IDs are generated automatically by PostgreSQL.
- Do not manually insert IDs unless there is a specific reason.
- Do not delete clients or lawyers that are referenced by existing cases or appointments.
- Deleting a case sets the related appointment's `case_id` to `NULL`.

### Database Schema File

The SQL commands used to create the tables are stored in:

```text
database/schema.sql
```

If the database structure needs to change, coordinate with the team and update the schema file.

**Important:** The shared Supabase database is already created. Team members should not recreate the tables every time they clone the project.

---

# Team Setup Guide

Follow these steps to run the project on your local computer.

## 6. Clone the Repository

Open your terminal:

```bash
git clone YOUR_REPOSITORY_URL
```

Move into the project folder:

```bash
cd YOUR_PROJECT_FOLDER
```

## 7. Install PHP

We use XAMPP to install PHP locally.

1. Download XAMPP from [Apache Friends](https://www.apachefriends.org/).
2. Install XAMPP.
3. Make sure PHP is available at:

```text
C:\xampp\php\php.exe
```

### Add PHP to PATH (Recommended)

Add this folder to your Windows Environment Variables:

```text
C:\xampp\php
```

Restart your terminal and check:

```powershell
php -v
```

If PHP is not recognized, use:

```powershell
C:\xampp\php\php.exe -v
```

## 8. Enable PostgreSQL Extensions

PHP needs the PDO PostgreSQL extension to connect to Supabase.

Open:

```text
C:\xampp\php\php.ini
```

Find these lines:

```ini
;extension=pdo_pgsql
;extension=pgsql
```

Remove the semicolons:

```ini
extension=pdo_pgsql
extension=pgsql
```

Save the file.

Make sure these files exist:

```text
C:\xampp\php\ext\php_pdo_pgsql.dll
C:\xampp\php\ext\php_pgsql.dll
```

Verify the extensions:

```powershell
php -m
```

Look for:

```text
PDO
pdo_pgsql
pgsql
```

If PHP is not in PATH:

```powershell
C:\xampp\php\php.exe -m
```

If the extensions do not appear, check which PHP configuration file your terminal is using:

```powershell
php --ini
```

## 9. Get Access to Supabase

All team members use the same Supabase project and database.

Ask the project owner to invite you to the Supabase project.

1. Open [Supabase Dashboard](https://supabase.com/dashboard).
2. Sign in using your invited account.
3. Open the Law Office Management System project.

## 10. Configure the .env File

The `.env` file stores database connection credentials.

It must be located in the project root:

```text
project/
├── .env
├── .env.example
└── backend/
```

### Step 1: Create your local .env file

Copy `.env.example`:

```powershell
Copy-Item .env.example .env
```

### Step 2: Get database credentials

Inside Supabase:

1. Open your project.
2. Click **Connect**.
3. Select the appropriate connection method.
4. Use the connection details provided by the project owner.

For this project, the PHP connection uses PostgreSQL through PDO with SSL required.

You need:

- DB_HOST
- DB_PORT
- DB_NAME
- DB_USER
- DB_PASSWORD

### Step 3: Add credentials to .env

Your `.env` should look like this:

```env
DB_HOST=your_supabase_host
DB_PORT=5432
DB_NAME=postgres
DB_USER=your_supabase_user
DB_PASSWORD=your_database_password
```

Replace the example values with your actual credentials.

### Important .env Rules

- Never commit `.env` to GitHub.
- Never put real passwords in `.env.example`.
- Each team member creates their own local `.env`.
- Keep `.env` in the project root.
- Do not share database passwords in public repositories or messages.

The `.gitignore` file must contain:

```gitignore
.env
/vendor/
```

## 11. Test the Database Connection

Before running the application, verify that PHP can connect to Supabase.

Run the existing connection test if available:

```powershell
php backend/test_connection.php
```

Or use the model test:

```powershell
php backend/tests/test_models.php
```

Expected output from the connection test:

```text
Database connection: SUCCESS
```

If you receive a connection error, check:

- Your `.env` credentials.
- Your internet connection.
- The PostgreSQL PDO extension.
- The database host and port.

## 12. Run the Project

Open the terminal in the project root and run:

```powershell
php -S localhost:8000
```

If PHP is not in PATH:

```powershell
C:\xampp\php\php.exe -S localhost:8000
```

Open the frontend:

```text
http://localhost:8000/frontend/index.html
```

The backend entry point:

```text
http://localhost:8000/backend/index.php
```

Keep the terminal running while using the application.

Press `Ctrl + C` to stop the server.

---

# Testing Guide

## 13. Test the Models

The project includes test files inside:

```text
backend/tests/
```

### Test 1: Model Initialization and Read Operations

```powershell
php backend/tests/test_models.php
```

This test checks:

- Database connection.
- Model initialization.
- `getAll()` operations.

An empty database should return zero records without errors.

### Test 2: Full CRUD Operations

```powershell
php backend/tests/test_crud.php
```

This test checks:

- Create records.
- Read records.
- Update records.
- Delete records.

The CRUD test uses a database transaction and rolls back the test changes after execution.

**Note:** PostgreSQL identity sequences may still advance after rollback, so gaps in generated IDs are normal.

---

# Team Collaboration Rules

## 14. Working with the Shared Database

All team members work with the same Supabase database.

- Each member runs the application locally.
- Database changes are shared between team members.
- Do not recreate existing tables.
- Do not change table structures without coordinating with the team.
- Update `database/schema.sql` whenever an agreed schema change is made.
- Use test data carefully because the database is shared.
- Do not run destructive SQL commands without team approval.

## 15. Git and GitHub Rules

- Create a separate branch for each feature.
- Commit your changes with clear messages.
- Do not commit `.env`.
- Pull the latest changes before starting new work.
- Communicate database schema changes to the team.

Example:

```bash
git pull origin main

git checkout -b feature/appointments

git add .

git commit -m "feat: add appointment management"

git push origin feature/appointments
```

## 16. Composer

Composer is PHP's dependency manager.

The current project uses PDO and PHP built-in functions, so Composer is not required for the current database connection or Models.

If external PHP packages are added in the future, Composer can be used to install and manage them.

---

## Troubleshooting

| Problem                    | Possible Solution                                        |
| -------------------------- | -------------------------------------------------------- |
| `php is not recognized`    | Add XAMPP PHP to PATH or use its full path               |
| `could not find driver`    | Enable `pdo_pgsql`                                       |
| Database connection failed | Check `.env` credentials                                 |
| `.env` file not found      | Make sure it is in the project root                      |
| Foreign key violation      | Check that the referenced client, lawyer, or case exists |
| Port already in use        | Use another port, such as `8001`                         |

## Need Help?

If you cannot connect to Supabase or run the project, contact the project owner and share the error message without exposing your database password.
