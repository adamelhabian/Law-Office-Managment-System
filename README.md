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
- **PDO:** Connect PHP to the database.
- **Composer:** Manage PHP dependencies.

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

## File Description

### Frontend

| File           | Description                                    |
| -------------- | ---------------------------------------------- |
| `index.html`   | Main dashboard page.                           |
| `clients.html` | Display and manage clients.                    |
| `cases.html`   | Display and manage cases.                      |
| `style.css`    | Website design and styles.                     |
| `main.js`      | Handle user interactions and backend requests. |

### Backend

| File                      | Description                            |
| ------------------------- | -------------------------------------- |
| `database.php`            | Connect PHP to the database.           |
| `Client.php`              | Handle client database operations.     |
| `CaseModel.php`           | Handle case database operations.       |
| `DashboardController.php` | Handle dashboard requests and data.    |
| `ClientController.php`    | Handle client requests.                |
| `CaseController.php`      | Handle case requests.                  |
| `index.php`               | Main entry point for backend requests. |

### Other Files

| File            | Description                                     |
| --------------- | ----------------------------------------------- |
| `schema.sql`    | Create the database tables.                     |
| `.env`          | Store private database credentials.             |
| `.env.example`  | Provide an example of environment variables.    |
| `.gitignore`    | Exclude private and unnecessary files from Git. |
| `composer.json` | Define PHP dependencies.                        |
| `composer.lock` | Store exact dependency versions.                |
| `README.md`     | Describe the project and setup instructions.    |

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

## Architecture

The project uses a simple MVC architecture.

- **Model:** Handles database operations.
- **View:** Displays the user interface.
- **Controller:** Handles requests and application logic.

The frontend communicates with the PHP backend using HTTP requests and JSON responses.

## Environment Setup

1. Create a Supabase project.
2. Open the SQL Editor in Supabase.
3. Run the SQL commands from `database/schema.sql`.
4. Copy `.env.example` and rename the copy to `.env`.
5. Add your Supabase database credentials to `.env`.

## Dependencies Installation

The project uses Composer to manage PHP dependencies.

Run the following command in the project root:

```bash
composer install
```

Composer will install the required packages and generate the `vendor/` directory.

## Run the Project

1. Make sure PHP and Composer are installed.
2. Enable the PDO PostgreSQL extension (`pdo_pgsql`).
3. Install dependencies using `composer install`.
4. Configure your database credentials in `.env`.
5. Start the PHP backend using a local PHP server.
6. Run the frontend using a local development server.
7. Open the frontend in your browser.
