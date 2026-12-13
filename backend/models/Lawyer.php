
<?php

class Lawyer
{
    private PDO $db;

    // Constructor
    public function __construct(PDO $db)
    {
        $this->db = $db;
    }

    // 1. Get all lawyers
    public function getAll()
    {
        $sql = "SELECT * FROM lawyers ORDER BY id DESC";

        $stmt = $this->db->prepare($sql);
        $stmt->execute();

        return $stmt->fetchAll();
    }

    // 2. Get one lawyer by ID
    public function getById($id)
    {
        $sql = "SELECT * FROM lawyers WHERE id = ?";

        $stmt = $this->db->prepare($sql);
        $stmt->execute([$id]);

        return $stmt->fetch();
    }

    // 3. Create a new lawyer
    public function create($data)
    {
        $sql = "
            INSERT INTO lawyers (name, phone, email, specialization)
            VALUES (?, ?, ?, ?)
            RETURNING id
        ";

        $stmt = $this->db->prepare($sql);

        $stmt->execute([
            $data['name'],
            $data['phone'],
            $data['email'] ?? null,
            $data['specialization']
        ]);

        return $stmt->fetchColumn();
    }

    // 4. Update lawyer information
    public function update($id, $data)
    {
        $sql = "
            UPDATE lawyers
            SET name = ?, phone = ?, email = ?, specialization = ?
            WHERE id = ?
        ";

        $stmt = $this->db->prepare($sql);

        return $stmt->execute([
            $data['name'],
            $data['phone'],
            $data['email'] ?? null,
            $data['specialization'],
            $id
        ]);
    }

    // 5. Delete a lawyer
    public function delete($id)
    {
        $sql = "DELETE FROM lawyers WHERE id = ?";

        $stmt = $this->db->prepare($sql);
        $stmt->execute([$id]);

        return $stmt->rowCount() > 0;
    }
}
