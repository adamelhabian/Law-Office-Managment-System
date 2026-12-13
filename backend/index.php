<?php

ob_start();
ini_set('display_errors', '0');

require_once __DIR__ . '/config/database.php';
require_once __DIR__ . '/models/Client.php';
require_once __DIR__ . '/models/Lawyer.php';
require_once __DIR__ . '/models/CaseModel.php';
require_once __DIR__ . '/models/Appointment.php';
require_once __DIR__ . '/controllers/ClientController.php';
require_once __DIR__ . '/controllers/LawyerController.php';
require_once __DIR__ . '/controllers/CaseController.php';
require_once __DIR__ . '/controllers/AppointmentController.php';
require_once __DIR__ . '/controllers/DashboardController.php';


// Helper functions

// Send a JSON answer and stop
function respond($data, int $code = 200): void
{
    ob_clean();
    http_response_code($code);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($data);
    exit;
}

// Send an error message and stop
function fail(string $message, int $code = 400): void
{
    respond(['error' => $message], $code);
}

// Read the JSON sent by the frontend
function readInput(): array
{
    $data = json_decode(file_get_contents('php://input'), true);

    if (!is_array($data)) {
        fail('Invalid data sent.');
    }

    return cleanData($data);
}

// Trim text and turn empty values into null (so the database stores NULL)
function cleanData(array $data): array
{
    foreach ($data as $key => $value) {
        if (is_string($value)) {
            $value = trim($value);
            $data[$key] = $value === '' ? null : $value;
        }
    }

    return $data;
}

function requireFields(array $data, array $fields): void
{
    foreach ($fields as $field) {
        if (empty($data[$field])) {
            fail("The field '$field' is required.");
        }
    }
}

function checkEmail(array $data): void
{
    if (!empty($data['email']) && !filter_var($data['email'], FILTER_VALIDATE_EMAIL)) {
        fail('Enter a valid email.');
    }
}

/* ---------- Routing ---------- */

$controllers = [
    'dashboard'    => DashboardController::class,
    'clients'      => ClientController::class,
    'lawyers'      => LawyerController::class,
    'cases'        => CaseController::class,
    'appointments' => AppointmentController::class,
];

$resource = $_GET['resource'] ?? '';
$id       = (int) ($_GET['id'] ?? 0);
$method   = $_SERVER['REQUEST_METHOD'];

if (!isset($controllers[$resource])) {
    fail('Unknown resource.', 404);
}

try {
    $db = (new Database())->connect();
    $controller = new $controllers[$resource]($db);

    // Dashboard is read only
    if ($resource === 'dashboard') {
        if ($method !== 'GET') {
            fail('Method not allowed.', 405);
        }
        respond($controller->getAll());
    }

    if (($method === 'PUT' || $method === 'DELETE') && $id <= 0) {
        fail('An id is required.');
    }

    switch ($method) {
        case 'GET':
            respond($id > 0 ? $controller->getOne($id) : $controller->getAll());

        case 'POST':
            respond(['id' => $controller->create(readInput())], 201);

        case 'PUT':
            $controller->update($id, readInput());
            respond(['message' => 'Updated.']);

        case 'DELETE':
            $controller->delete($id);
            respond(['message' => 'Deleted.']);

        default:
            fail('Method not allowed.', 405);
    }

} catch (PDOException $e) {
    error_log($e->getMessage());
    $state = (string) $e->getCode(); // PostgreSQL error code

    // 23503 = foreign key problem
    if ($state === '23503') {
        fail($method === 'DELETE'
            ? 'Cannot delete: this record is used by cases or appointments.'
            : 'The selected client, lawyer or case does not exist.', 409);
    }

    // 22xxx / 23xxx = bad value (wrong date, text too long, wrong status...)
    if (str_starts_with($state, '22') || str_starts_with($state, '23')) {
        fail('A value is invalid or too long.');
    }

    fail('Database error.', 500);

} catch (Throwable $e) {
    error_log($e->getMessage());
    fail($e->getMessage() === 'Database connection failed.' ? $e->getMessage() : 'Server error.', 500);
}