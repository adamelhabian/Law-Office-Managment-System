<?php

class LawyerController
{
    private Lawyer $lawyer;

    public function __construct(PDO $db)
    {
        $this->lawyer = new Lawyer($db);
    }

    public function getAll()
    {
        return $this->lawyer->getAll();
    }

    public function getOne(int $id)
    {
        $lawyer = $this->lawyer->getById($id);

        if (!$lawyer) {
            fail('Lawyer not found.', 404);
        }

        return $lawyer;
    }

    public function create(array $data)
    {
        $this->validate($data);
        return $this->lawyer->create($data);
    }

    public function update(int $id, array $data)
    {
        $this->getOne($id); // stops with 404 if it does not exist
        $this->validate($data);
        $this->lawyer->update($id, $data);
    }

    public function delete(int $id)
    {
        if (!$this->lawyer->delete($id)) {
            fail('Lawyer not found.', 404);
        }
    }

    private function validate(array $data)
    {
        requireFields($data, ['name', 'phone', 'specialization']);
        checkEmail($data);
    }
}