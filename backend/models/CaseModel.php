
<?php

class CaseModel
{
    private PDO $db;

    // Constructor
    public function __construct(PDO $db)
    {
        $this->db = $db;
    }

    // 1. Get all cases with client and lawyer names
    public function getAll()
    {
        $sql = "
            SELECT
                cases.*,
                clients.name AS client_name,
                lawyers.name AS lawyer_name
            FROM cases
            INNER JOIN clients
                ON cases.client_id = clients.id
            INNER JOIN lawyers
                ON cases.lawyer_id = lawyers.id
            ORDER BY cases.id DESC
        ";

        $stmt = $this->db->prepare($sql);
        $stmt->execute();

        return $stmt->fetchAll();
    }

    // 2. Get one case by ID
    public function getById($id)
    {
        $sql = "
            SELECT
                cases.*,
                clients.name AS client_name,
                lawyers.name AS lawyer_name
            FROM cases
            INNER JOIN clients
                ON cases.client_id = clients.id
            INNER JOIN lawyers
                ON cases.lawyer_id = lawyers.id
            WHERE cases.id = ?
        ";

        $stmt = $this->db->prepare($sql);
        $stmt->execute([$id]);

        return $stmt->fetch();
    }

    // 3. Create a new case
    public function create($data)
    {
        $sql = "
            INSERT INTO cases
                (title, description, status, case_date, client_id, lawyer_id)
            VALUES (?, ?, ?, ?, ?, ?)
            RETURNING id
        ";

        $stmt = $this->db->prepare($sql);

        $stmt->execute([
            $data['title'],
            $data['description'] ?? null,
            $data['status'] ?? 'Pending',
            $data['case_date'] ?? null,
            $data['client_id'],
            $data['lawyer_id']
        ]);

        return $stmt->fetchColumn();
    }

    // 4. Update an existing case
    public function update($id, $data)
    {
        $sql = "
            UPDATE cases
            SET
                title = ?,
                description = ?,
                status = ?,
                case_date = ?,
                client_id = ?,
                lawyer_id = ?
            WHERE id = ?
        ";

        $stmt = $this->db->prepare($sql);

        return $stmt->execute([
            $data['title'],
            $data['description'] ?? null,
            $data['status'] ?? 'Pending',
            $data['case_date'] ?? null,
            $data['client_id'],
            $data['lawyer_id'],
            $id
        ]);
    }

    // 5. Delete a case
    public function delete($id)
    {
        $sql = "DELETE FROM cases WHERE id = ?";

        $stmt = $this->db->prepare($sql);
        $stmt->execute([$id]);

        return $stmt->rowCount() > 0;
    }

    // 6. Get all cases belonging to a specific client
    public function getByClientId($clientId)
    {
        $sql = "
            SELECT *
            FROM cases
            WHERE client_id = ?
            ORDER BY id DESC
        ";

        $stmt = $this->db->prepare($sql);
        $stmt->execute([$clientId]);

        return $stmt->fetchAll();
    }

    // 7. Get all cases assigned to a specific lawyer
    public function getByLawyerId($lawyerId)
    {
        $sql = "
            SELECT *
            FROM cases
            WHERE lawyer_id = ?
            ORDER BY id DESC
        ";

        $stmt = $this->db->prepare($sql);
        $stmt->execute([$lawyerId]);

        return $stmt->fetchAll();
    }
}
