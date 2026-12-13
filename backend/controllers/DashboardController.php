<?php

class DashboardController
{
    private PDO $db;

    public function __construct(PDO $db)
    {
        $this->db = $db;
    }

    // Numbers and latest records shown on the first page
    public function getAll()
    {
        $clients      = (new Client($this->db))->getAll();
        $lawyers      = (new Lawyer($this->db))->getAll();
        $cases        = (new CaseModel($this->db))->getAll();        // newest first
        $appointments = (new Appointment($this->db))->getAll();      // latest date first

        // How many cases are in each status
        $statuses = array_count_values(array_column($cases, 'status'));

        return [
            'total_clients'       => count($clients),
            'total_lawyers'       => count($lawyers),
            'total_cases'         => count($cases),
            'pending_cases'       => $statuses['Pending'] ?? 0,
            'progress_cases'      => $statuses['In Progress'] ?? 0,
            'closed_cases'        => $statuses['Closed'] ?? 0,
            'recent_cases'        => array_slice($cases, 0, 5),
            'recent_appointments' => array_slice($appointments, 0, 5),
        ];
    }
}