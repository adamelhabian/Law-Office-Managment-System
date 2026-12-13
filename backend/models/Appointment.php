
<?php

class Appointment
{
    private PDO $db;

    // Constructor
    public function __construct(PDO $db)
    {
        $this->db = $db;
    }

    // 1. Get all appointments with client, lawyer, and case names
    public function getAll()
    {
        $sql = "
            SELECT
                appointments.*,
                clients.name AS client_name,
                lawyers.name AS lawyer_name,
                cases.title AS case_title
            FROM appointments
            INNER JOIN clients
                ON appointments.client_id = clients.id
            INNER JOIN lawyers
                ON appointments.lawyer_id = lawyers.id
            LEFT JOIN cases
                ON appointments.case_id = cases.id
            ORDER BY appointments.appointment_date DESC,
                     appointments.appointment_time DESC
        ";

        $stmt = $this->db->prepare($sql);
        $stmt->execute();

        return $stmt->fetchAll();
    }

    // 2. Get one appointment by ID
    public function getById($id)
    {
        $sql = "
            SELECT
                appointments.*,
                clients.name AS client_name,
                lawyers.name AS lawyer_name,
                cases.title AS case_title
            FROM appointments
            INNER JOIN clients
                ON appointments.client_id = clients.id
            INNER JOIN lawyers
                ON appointments.lawyer_id = lawyers.id
            LEFT JOIN cases
                ON appointments.case_id = cases.id
            WHERE appointments.id = ?
        ";

        $stmt = $this->db->prepare($sql);
        $stmt->execute([$id]);

        return $stmt->fetch();
    }

    // 3. Create a new appointment
    public function create($data)
    {
        $sql = "
            INSERT INTO appointments
                (client_id, lawyer_id, case_id,
                 appointment_date, appointment_time, status)
            VALUES (?, ?, ?, ?, ?, ?)
            RETURNING id
        ";

        $stmt = $this->db->prepare($sql);

        $stmt->execute([
            $data['client_id'],
            $data['lawyer_id'],
            $data['case_id'] ?? null,
            $data['appointment_date'],
            $data['appointment_time'],
            $data['status'] ?? 'Scheduled'
        ]);

        return $stmt->fetchColumn();
    }

    // 4. Update an existing appointment
    public function update($id, $data)
    {
        $sql = "
            UPDATE appointments
            SET
                client_id = ?,
                lawyer_id = ?,
                case_id = ?,
                appointment_date = ?,
                appointment_time = ?,
                status = ?
            WHERE id = ?
        ";

        $stmt = $this->db->prepare($sql);

        return $stmt->execute([
            $data['client_id'],
            $data['lawyer_id'],
            $data['case_id'] ?? null,
            $data['appointment_date'],
            $data['appointment_time'],
            $data['status'] ?? 'Scheduled',
            $id
        ]);
    }

    // 5. Delete an appointment
    public function delete($id)
    {
        $sql = "DELETE FROM appointments WHERE id = ?";

        $stmt = $this->db->prepare($sql);
        $stmt->execute([$id]);

        return $stmt->rowCount() > 0;
    }

    // 6. Get appointments by client ID
    public function getByClientId($clientId)
    {
        $sql = "
            SELECT *
            FROM appointments
            WHERE client_id = ?
            ORDER BY appointment_date DESC, appointment_time DESC
        ";

        $stmt = $this->db->prepare($sql);
        $stmt->execute([$clientId]);

        return $stmt->fetchAll();
    }

    // 7. Get appointments by lawyer ID
    public function getByLawyerId($lawyerId)
    {
        $sql = "
            SELECT *
            FROM appointments
            WHERE lawyer_id = ?
            ORDER BY appointment_date DESC, appointment_time DESC
        ";

        $stmt = $this->db->prepare($sql);
        $stmt->execute([$lawyerId]);

        return $stmt->fetchAll();
    }
}
