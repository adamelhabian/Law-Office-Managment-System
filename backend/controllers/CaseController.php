<?php

class CaseController
{
    private CaseModel $case;

    public function __construct(PDO $db)
    {
        $this->case = new CaseModel($db);
    }

    public function getAll()
    {
        return $this->case->getAll();
    }

    public function getOne(int $id)
    {
        $case = $this->case->getById($id);

        if (!$case) {
            fail('Case not found.', 404);
        }

        return $case;
    }

    public function create(array $data)
    {
        $this->validate($data);
        return $this->case->create($data);
    }

    public function update(int $id, array $data)
    {
        $this->getOne($id);
        $this->validate($data);
        $this->case->update($id, $data);
    }

    public function delete(int $id)
    {
        if (!$this->case->delete($id)) {
            fail('Case not found.', 404);
        }
    }

    private function validate(array $data)
    {
        requireFields($data, ['title', 'client_id', 'lawyer_id']);

        $statuses = ['Pending', 'In Progress', 'Closed'];
        if (!empty($data['status']) && !in_array($data['status'], $statuses, true)) {
            fail('Invalid case status.');
        }
    }
}