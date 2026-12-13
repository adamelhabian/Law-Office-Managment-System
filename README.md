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
Law-Office-Management-System/
│
├── frontend/
│   ├── fenalht.html
│   ├── clients.html
│   ├── cases.html
│   ├── fenalcss.css
│   ├── fenaljav.js
│   │
│   └── assets/
│       ├── css/
│       │   └── style.css
│       │
│       ├── js/
│       │   └── main.js
│       │
│       └── images/
│           └── .gitkeep
│
├── backend/
│   ├── index.php
│   │
│   ├── config/
│   │   └── database.php
│   │
│   ├── controllers/
│   │   ├── DashboardController.php
│   │   ├── ClientController.php
│   │   ├── LawyerController.php
│   │   ├── CaseController.php
│   │   └── AppointmentController.php
│   │
│   └── models/
│       ├── Client.php
│       ├── Lawyer.php
│       ├── CaseModel.php
│       └── Appointment.php
│
├── database/
│   └── schema.sql
│
├── .env
├── .env.example
├── .gitignore
├── composer.json
└── README.md
```

### Folder Description

- **frontend/**: Contains the HTML pages, CSS files, JavaScript files, and images.
- **backend/**: Contains the PHP backend.
- **config/**: Contains database connection settings.
- **controllers/**: Handles application requests and communicates with models.
- **models/**: Contains database queries and operations.
- **database/**: Contains the SQL schema used to create the database.
- **.env**: Stores local database credentials. Never upload this file to GitHub.
- **.env.example**: Provides an example of the required environment variables.

## 4. Architecture

The project follows a simple MVC architecture.

- **Model:** Handles database queries and operations.
- **View:** Displays the frontend interface.
- **Controller:** Handles requests and application logic.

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

Stores information about lawyers working in the office.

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

Foreign keys maintain relationships between tables.

### Important Database Rules

- IDs are generated automatically by PostgreSQL.
- Do not manually insert IDs unless necessary.
- Do not delete clients or lawyers referenced by existing records.
- Deleting a case sets the related appointment's `case_id` to `NULL`.

### Database Schema

The SQL commands used to create the tables are stored in:

```text
database/schema.sql
```

The shared Supabase database is already created. Team members should not recreate the tables every time they clone the project.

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
cd Law-Office-Managment-System
```

## 7. Set Up Supabase

All team members use the same Supabase PostgreSQL database.

### Step 1: Get Access

Ask the project owner to invite you to the Supabase project.

1. Open [Supabase Dashboard](https://supabase.com/dashboard).
2. Sign in using your invited account.
3. Open the Law Office Management System project.

### Step 2: Get Database Credentials

Inside Supabase:

1. Open your project.
2. Click **Connect**.
3. Select the PostgreSQL connection details provided by the project owner.
4. Copy the required database credentials.

You need:

- `DB_HOST`
- `DB_PORT`
- `DB_NAME`
- `DB_USER`
- `DB_PASSWORD`

For this project, PHP connects to PostgreSQL using PDO with SSL enabled.

**Important:** These are database credentials, not your Supabase account password.

## 8. Install and Configure PHP

We use XAMPP to install PHP locally.

1. Download XAMPP from [Apache Friends](https://www.apachefriends.org/).
2. Install XAMPP.
3. Make sure PHP is available at:

```text
C:\xampp\php\php.exe
```

### Enable PostgreSQL Extensions

Open:

```text
C:\xampp\php\php.ini
```

Find:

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

Check that these files exist:

```text
C:\xampp\php\ext\php_pdo_pgsql.dll
C:\xampp\php\ext\php_pgsql.dll
```

Verify the extensions:

```powershell
C:\xampp\php\php.exe -m
```

Make sure you can see:

```text
PDO
pdo_pgsql
pgsql
```

### Check PHP Installation

```powershell
C:\xampp\php\php.exe -v
```

If PHP is added to your Windows PATH, you can simply use:

```powershell
php -v
```

## 9. Configure the .env File

The `.env` file stores your local database connection credentials.

It must be located in the project root:

```text
Law-Office-Managment-System/
│
├── .env
├── .env.example
└── backend/
```

### Step 1: Create Your Local .env File

Copy `.env.example`:

```powershell
Copy-Item .env.example .env
```

### Step 2: Add Your Database Credentials

Open `.env` and update the values:

```env
DB_HOST=your_supabase_host
DB_PORT=5432
DB_NAME=postgres
DB_USER=your_supabase_user
DB_PASSWORD=your_database_password
```

Replace the example values with your actual Supabase database credentials.

### Important .env Rules

- Never commit `.env` to GitHub.
- Never put real passwords in `.env.example`.
- Each team member creates their own local `.env`.
- Keep `.env` in the project root.
- Never share database passwords publicly.

The `.gitignore` file must contain:

```gitignore
.env
/vendor/
```

## 10. Test the Database Connection

Before running the application, make sure PHP can connect to Supabase.

You can test the connection using the project's database connection configuration.

The expected result is a successful database connection.

If you encounter an error, check:

- Your `.env` credentials.
- Your internet connection.
- The `pdo_pgsql` extension.
- The database host and port.
- SSL configuration in `database.php`.

## 11. Run the Project

The project uses PHP's built-in development server. You do not need to start Apache or use VS Code Live Server.

### Step 1: Open the Project Root

Open your terminal inside:

```text
Law-Office-Managment-System/
```

### Step 2: Start the PHP Server

Run:

```powershell
php -S 127.0.0.1:8000
```

If PHP is not added to PATH, use:

```powershell
C:\xampp\php\php.exe -S 127.0.0.1:8000
```

Keep the terminal open while using the application.

### Step 3: Open the Frontend

Open your browser and visit:

**Main Application:**

```text
http://127.0.0.1:8000/frontend/fenalht.html
```

**Other Pages:**

```text
http://127.0.0.1:8000/frontend/clients.html
```

```text
http://127.0.0.1:8000/frontend/cases.html
```

### Step 4: Backend Entry Point

The PHP backend entry point is:

```text
http://127.0.0.1:8000/backend/index.php
```

The frontend sends HTTP requests to the backend, which communicates with the Supabase database.

### Step 5: Stop the Server

When you finish working, return to the terminal and press:

```text
Ctrl + C
```

**Important:** If port `8000` is already being used, choose another port, such as `8001`, and update the application URL accordingly.

---

# Team Collaboration Rules

## 12. Working with the Shared Database

All team members work with the same Supabase database.

- Each member runs the application locally.
- Database changes are shared between team members.
- Do not recreate existing tables.
- Do not change table structures without coordinating with the team.
- Update `database/schema.sql` whenever an agreed schema change is made.
- Use test data carefully because the database is shared.
- Do not run destructive SQL commands without team approval.

## 13. Git and GitHub Rules

- Create a separate branch for each feature.
- Commit your changes with clear messages.
- Never commit `.env`.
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

## 14. Composer

Composer is PHP's dependency manager.

The current project uses PDO and native PHP functions. Composer is not required for the current database connection or application functionality.

If external PHP packages are added in the future, Composer can be used to manage them.

---

# Troubleshooting

| Problem                    | Possible Solution                          |
| -------------------------- | ------------------------------------------ |
| `php is not recognized`    | Add XAMPP PHP to PATH or use its full path |
| `could not find driver`    | Enable `pdo_pgsql`                         |
| Database connection failed | Check `.env` credentials                   |
| `.env` file not found      | Make sure it is in the project root        |
| Foreign key violation      | Check that the referenced record exists    |
| Port already in use        | Use another port, such as `8001`           |
| Frontend does not open     | Check the PHP server and frontend URL      |
| API requests fail          | Check the backend URL and browser console  |

## Need Help?

If you cannot connect to Supabase or run the project, contact the project owner and share the error message without exposing your database password.
