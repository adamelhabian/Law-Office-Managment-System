<?php

class AppointmentController
{
    private Appointment $appointment;
    private CaseModel $case;

    public function __construct(PDO $db)
    {
        $this->appointment = new Appointment($db);
        $this->case = new CaseModel($db);
    }

    public function getAll()
    {
        return $this->appointment->getAll();
    }

    public function getOne(int $id)
    {
        $appointment = $this->appointment->getById($id);

        if (!$appointment) {
            fail('Appointment not found.', 404);
        }

        return $appointment;
    }

    public function create(array $data)
    {
        $this->validate($data);
        return $this->appointment->create($data);
    }

    public function update(int $id, array $data)
    {
        $this->getOne($id);
        $this->validate($data);
        $this->appointment->update($id, $data);
    }

    public function delete(int $id)
    {
        if (!$this->appointment->delete($id)) {
            fail('Appointment not found.', 404);
        }
    }

    private function validate(array $data)
    {
        requireFields($data, ['client_id', 'lawyer_id', 'appointment_date', 'appointment_time']);

        $statuses = ['Scheduled', 'Completed', 'Cancelled'];
        if (!empty($data['status']) && !in_array($data['status'], $statuses, true)) {
            fail('Invalid appointment status.');
        }

        // A chosen case must belong to the chosen client
        if (!empty($data['case_id'])) {
            $case = $this->case->getById($data['case_id']);

            if (!$case || $case['client_id'] != $data['client_id']) {
                fail('This case belongs to another client.');
            }
        }
    }
}