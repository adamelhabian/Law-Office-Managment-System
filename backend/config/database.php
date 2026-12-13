

<?php

// this class response for database connection
class Database
{
    // ?PDO -> means datatype of this var will be PDO or null
    private ?PDO $connection = null;
    // -> to use method and property of object

    public function connect()
    {
        if ($this->connection !== null) {
            return $this->connection;
        }
        // this function read file . ININ and retur associative array (dict in python)
        // __DIR__ : this magic constant in php return the full path of folder that this current file locate on

        $env = parse_ini_file(__DIR__ . '/../../.env', false, INI_SCANNER_RAW);

        if (!$env) {
            die("Could not load .env file");
        }

        $host = $env['DB_HOST'];
        $port = $env['DB_PORT'];
        $dbname = $env['DB_NAME'];
        $user = $env['DB_USER'];
        $password = $env['DB_PASSWORD'];

        // dsn : data source name
        $dsn = "pgsql:host=$host;port=$port;dbname=$dbname;sslmode=require";

        // PDO : php data object it's php extension to deal with different databases using unified interface 
        try {
            $this->connection = new PDO($dsn, $user, $password, [
                PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC
            ]);

            return $this->connection;

        } catch (PDOException $e) {
            error_log($e->getMessage());
            throw new RuntimeException("Database connection failed.");
        }
    }
}

?>
