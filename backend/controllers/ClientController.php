<?php

class ClientController
{
    private PDO $db;
    private Client $client;

    public function __construct(PDO $db)
    {
        $this->db = $db;
        $this->client = new Client($db);
    }

    public function getAll()
    {
        return $this->client->getAll();
    }

    public function getOne(int $id)
    {
        $client = $this->client->getById($id);

        if (!$client) {
            fail('Client not found.', 404);
        }

        return $client;
    }

    // If "first_case" is sent, the client and the case are saved together
    public function create(array $data)
    {
        $this->validate($data);

        // Transaction: if the case fails, the client is not saved either
        // (an unfinished transaction is cancelled when the script stops)
        $this->db->beginTransaction();

        $clientId = $this->client->create($data);

        if (!empty($data['first_case']) && is_array($data['first_case'])) {
            $case = cleanData($data['first_case']);
            $case['client_id'] = $clientId;
            (new CaseController($this->db))->create($case);
        }

        $this->db->commit();

        return $clientId;
    }

    public function update(int $id, array $data)
    {
        $this->getOne($id);
        $this->validate($data);
        $this->client->update($id, $data);
    }

    public function delete(int $id)
    {
        if (!$this->client->delete($id)) {
            fail('Client not found.', 404);
        }
    }

    private function validate(array $data)
    {
        requireFields($data, ['name', 'phone']);
        checkEmail($data);
    }
}