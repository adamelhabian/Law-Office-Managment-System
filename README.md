# Law Office Management System

## Project Description

A simple web application for managing a law office.

The system helps the office manage clients and their legal cases in one place.

## Technologies Used

- **HTML:** Build web pages.
- **CSS:** Style the pages.
- **JavaScript:** Handle user interactions and send requests.
- **PHP:** Handle backend logic and database operations.
- **PostgreSQL:** Store clients and cases data.
- **Supabase:** Provide the PostgreSQL database.
- **PDO:** Connect PHP to PostgreSQL.
- **Git & GitHub:** Manage and share project code.

## Project Structure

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
│   ├── models/
│   │   ├── Client.php
│   │   └── CaseModel.php
│   ├── controllers/
│   │   ├── DashboardController.php
│   │   ├── ClientController.php
│   │   └── CaseController.php
│   └── index.php
│
├── database/
│   └── schema.sql
│
├── .env
├── .env.example
├── .gitignore
├── composer.json
├── composer.lock
└── README.md
```

## Architecture

The project uses a simple MVC architecture.

- **Model:** Handles database operations.
- **View:** Displays the user interface.
- **Controller:** Handles requests and application logic.

The frontend communicates with the PHP backend using HTTP requests and JSON responses.

## Database Schema

The database contains two main tables.

### 1. Clients

Stores information about each client.

| Column       | Description           |
| ------------ | --------------------- |
| `id`         | Unique client ID.     |
| `name`       | Client name.          |
| `phone`      | Client phone number.  |
| `email`      | Client email.         |
| `address`    | Client address.       |
| `created_at` | Record creation date. |

### 2. Cases

Stores information about legal cases.

| Column        | Description                         |
| ------------- | ----------------------------------- |
| `id`          | Unique case ID.                     |
| `title`       | Case title.                         |
| `description` | Case details.                       |
| `status`      | Pending, In Progress, or Closed.    |
| `case_date`   | Case date.                          |
| `client_id`   | ID of the client who owns the case. |
| `created_at`  | Record creation date.               |

### Database Relationship

- One client can have many cases.
- Each case belongs to one client.
- `client_id` is a foreign key referencing `clients.id`.

## Main Features

### Dashboard

- View total clients.
- View total cases.
- View pending, in-progress, and closed cases.
- View recent cases.

### Client Management

- Add new clients.
- View all clients.
- Edit client information.
- Delete clients.
- Search clients by name, phone, or email.
- View client details and related cases.

### Case Management

- Add new cases.
- View all cases.
- Edit case information.
- Delete cases.
- Search cases by title.
- Filter cases by status or client.
- Update case status.
- View case details.

---

# Team Setup Guide

Follow these steps to run the project on your local computer and connect it to the shared Supabase database.

## 1. Clone the Repository

Open your terminal and run:

```bash
git clone YOUR_REPOSITORY_URL
```

Move into the project folder:

```bash
cd Law-Office-Management-System
```

## 2. Install PHP

We use XAMPP to run PHP locally.

1. Download XAMPP from [Apache Friends](https://www.apachefriends.org/).
2. Install XAMPP.
3. Make sure PHP is available in:

```text
C:\xampp\php\php.exe
```

### Add PHP to PATH (Recommended)

Add this folder to your Windows Environment Variables:

```text
C:\xampp\php
```

Restart VS Code after updating PATH.

Check PHP installation:

```powershell
php -v
```

If PHP is not recognized, use its full path:

```powershell
C:\xampp\php\php.exe -v
```

## 3. Enable PostgreSQL Extension

PHP needs the PostgreSQL PDO extension to connect to Supabase.

1. Open:

```text
C:\xampp\php\php.ini
```

2. Find these lines:

```ini
;extension=pdo_pgsql
;extension=pgsql
```

3. Remove the semicolons:

```ini
extension=pdo_pgsql
extension=pgsql
```

4. Save the file.

Check that the following files exist:

```text
C:\xampp\php\ext\php_pdo_pgsql.dll
C:\xampp\php\ext\php_pgsql.dll
```

Verify the extensions:

```powershell
php -m | findstr /i "PDO pdo_pgsql pgsql"
```

Expected output:

```text
PDO
pdo_pgsql
pgsql
```

If PHP is not in PATH, use:

```powershell
C:\xampp\php\php.exe -m | findstr /i "PDO pdo_pgsql pgsql"
```

## 4. Get Access to Supabase

Ask the project owner to invite you to the Supabase project.

1. Open [Supabase Dashboard](https://supabase.com/dashboard).
2. Sign in using your invited account.
3. Open the Law Office Management System project.

## 5. Get Database Connection Details

Inside the Supabase project:

1. Click **Connect**.
2. Find the database connection options.
3. Select **Session Pooler**.
4. Get the following connection details:

- Host
- Port
- Database name
- User
- Password

Use the connection details provided by the project owner.

**Important:** Never share database passwords in public GitHub repositories or commit them to Git.

## 6. Configure Environment Variables

The project uses a `.env` file to store database credentials.

In the project root, you will find:

```text
.env.example
```

Create your own `.env` file by copying it.

Using PowerShell:

```powershell
Copy-Item .env.example .env
```

Open `.env` and add the connection details:

```env
DB_HOST=your_supabase_host
DB_PORT=5432
DB_NAME=postgres
DB_USER=your_supabase_user
DB_PASSWORD=your_database_password
```

Replace the example values with the actual credentials provided by the project owner.

**Important:**

- Keep `.env` in the project root.
- Never commit `.env` to GitHub.
- Do not modify `.env.example` with your private credentials.
- Each team member must create their own local `.env` file.

## 7. Test the Database Connection

Before running the application, make sure the PHP connection works.

Create a temporary file:

```text
backend/test_connection.php
```

Add this code:

```php
<?php

require_once __DIR__ . '/config/database.php';

try {
    $database = new Database();
    $connection = $database->connect();

    echo "Successfully connected to Supabase!";

} catch (Exception $e) {
    echo "Connection failed: " . $e->getMessage();
}
```

Open the VS Code terminal in the project root and run:

```powershell
php backend/test_connection.php
```

If PHP is not in PATH:

```powershell
C:\xampp\php\php.exe backend/test_connection.php
```

Expected result:

```text
Successfully connected to Supabase!
```

After the test succeeds, delete `backend/test_connection.php`.

## 8. Run the Project

Open the terminal in the project root and run:

```powershell
php -S localhost:8000
```

If PHP is not in PATH:

```powershell
C:\xampp\php\php.exe -S localhost:8000
```

Open the frontend in your browser:

```text
http://localhost:8000/frontend/index.html
```

The backend entry point is available at:

```text
http://localhost:8000/backend/index.php
```

Keep the terminal running while using the application.

Press `Ctrl + C` to stop the PHP development server.

## 9. Composer (When Required)

Composer is PHP's dependency manager.

If the project adds Composer packages, install Composer and run this command from the project root:

```bash
composer install
```

This installs the dependencies defined in `composer.json`.

The current database connection uses PHP's built-in `parse_ini_file()` function, so Composer is not required just to connect to Supabase.

## 10. Team Database Rules

- All team members work with the same Supabase database.
- Each member runs the project locally.
- Changes to the shared database are visible to all team members.
- Do not modify or delete database tables without coordinating with the team.
- Never commit `.env` or share database passwords through GitHub.
- Use Git branches when working on different features.

---

## Important Notes

- Make sure PHP and `pdo_pgsql` are installed and enabled.
- Make sure your `.env` file contains valid Supabase credentials.
- Do not upload private credentials to GitHub.
- Contact the project owner if you cannot access the Supabase project or database.
