
<?php

class Client
{
    private PDO $db;

 
    public function __construct(PDO $db) // instead each object create connection with database by itself we give him instead of this
    {
        $this->db = $db;
    }

    // 1. Get all clients
    public function getAll()
    {
        $sql = "SELECT * FROM clients ORDER BY id DESC";

        $stmt = $this->db->prepare($sql);
        $stmt->execute();

        return $stmt->fetchAll();
    }

    // 2. Get one client by ID
    public function getById($id)
    {
        $sql = "SELECT * FROM clients WHERE id = ?";

        $stmt = $this->db->prepare($sql);
        $stmt->execute([$id]);

        return $stmt->fetch();
    }

    // 3. Add a new client
    // $data = [
    // 'name' => 'Adam',
    // 'phone' => '01012345678',
    // 'email' => 'adam@example.com',
    // 'address' => 'Mansoura'
    // ];
    
    public function create($data)
    {
        $sql = "
            INSERT INTO clients (name, phone, email, address)
            VALUES (?, ?, ?, ?)
            RETURNING id
        ";

        $stmt = $this->db->prepare($sql);

        $stmt->execute([
            $data['name'],
            $data['phone'],
            $data['email'] ?? null,
            $data['address'] ?? null
        ]);

        return $stmt->fetchColumn();
    }

    // 4. Update client information
    public function update($id, $data)
    {
        $sql = "
            UPDATE clients
            SET name = ?, phone = ?, email = ?, address = ?
            WHERE id = ?
        ";

        $stmt = $this->db->prepare($sql);

        return $stmt->execute([
            $data['name'],
            $data['phone'],
            $data['email'] ?? null,
            $data['address'] ?? null,
            $id
        ]);
    }

    // 5. Delete a client
    public function delete($id)
    {
        $sql = "DELETE FROM clients WHERE id = ?";

        $stmt = $this->db->prepare($sql);
        $stmt->execute([$id]);

        return $stmt->rowCount() > 0; // row_count return rows affected by operation
    }
}
