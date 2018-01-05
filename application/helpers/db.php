<?php
if (!defined('RESTRICTED')) {
    exit('No direct script access allowed!');
}

class Db_Helper extends Core
{
    public function __construct()
    {
        parent::__construct();
    }

    public function insert($table = null, $data = null)
    {
        if ($table && $data) {
            $statment = null;
            $fieldsName = null;
            $exFiledsName = null;
            $exArr = array();
            $db = self::connect();

            $i = 0;
            foreach ($data as $key => $value) {
                $fieldsName .= $key;
                $exFiledsName .= ":".$key;
                $exArr[":".$key] = $value;

                if ($i < (count($data)-1)) {
                    $fieldsName .= ", ";
                    $exFiledsName .= ", ";
                }
                $i++;
            }

            $sql = "INSERT INTO `" . $table . "` (" . $fieldsName . ") VALUES (" . $exFiledsName . ")";
            $statment = $db->prepare($sql);
            return $statment->execute($exArr);
        }
        die("Db_Helper::insert -> Hibás bemeneti adat(ok)");
    }

    public function modify($table = null, $where = null, $data = null)
    {
        if ($table && is_array($where) && is_array($data)) {
            $sql = "UPDATE ".$table." SET";
            $i = 0;
            foreach ($data as $key => $value) {
                $sql .= " ".$key." = '".$value."'";
                if ($i < count($data)-1) {
                    $sql .= ", ";
                }
                $i++;
            }
            $sql .= " WHERE";
            foreach ($where as $key => $value) {
                $sql .= " ".$key." = '".$value."'";
            }
            $sql .= ";";

            $db = self::connect();
            $statment = $db->prepare($sql);
            return $statment->execute();
        }
        die("Db_Helper::modify -> Hibás bemeneti adat(ok).");
    }

    public function get($table = null, $order = null) // $order = array('id' => 'ASC');
    {
        if ($table) {
            $db = self::connect();
            $sql = 'SELECT * FROM `' . $table;
            if (is_array($order)) {
                $sql .= " ORDER BY ";
                foreach ($order as $key => $value) {
                    $sql .= $key . " " . $value;
                }
            }
            $sql .= '`;';
            $query = $db->prepare($sql);
            $query->execute();
            $result = $query->fetchAll();
            return self::removeNumericKey($result);
        }
        return false;
    }

    public function findOne($table = null, $name = null, $value = null)
    {
        if ($table && $name && $value) {
            $db = self::connect();
            $sql = "SELECT * FROM " . $table . " WHERE " . $name . " = '" . $value . "' LIMIT 1;";
            $query = $db->prepare($sql);
            $query->execute();
            $result = $query->fetchAll();
            return self::removeNumericKey($result);
        }
        return false;
    }

    public function findMore($table = null, $where = null, $limit = null, $skip = null, $order = null) // $where = array('column' => 'value', 'column2' => 'value2');
    {
        if ($table && is_array($where)) {
            $db = self::connect();
            $sql = null;
            if ($where) {
                $sql = self::getCondition($table, $where, false, $limit, $skip, $order);
            }
            if ($sql) {
                $query = $db->prepare($sql);
                $query->execute();
                $result = $query->fetchAll();
                return self::removeNumericKey($result);
            }
            return false;
        }
        return false;
    }

    public function delete($table = null, $where = null)
    {
        if ($table && is_array($where)) {
            $db = self::connect();
            $sql = null;
            if ($where) {
                $sql = self::getCondition($table, $where, true);
            }
            if ($sql) {
                $query = $db->prepare($sql);
                $query->execute();
                return true;
            }
            return false;
        }
        return false;
    }

    public function count($table = null, $where = null) // $where = array('column' => 'value', 'column2' => 'value2');
    {
        if ($table) {
            $db = self::connect();
            $sql = null;
            if ($where) {
                $sql = self::getCondition($table, $where);
            }
            if ($sql) {
                $query = $db->prepare($sql);
                $query->execute();
                $count = $query->rowCount();
                return $count;
            }
            return false;
        }
        return false;
    }

    public function customSQL($sql = null)
    {
        if ($sql) {
            $db = self::connect();
            $query = $db->prepare($sql);
            $query->execute();
            $result = $query->fetchAll();
            return self::removeNumericKey($result);
        }
        return false;
    }

    private function connect()
    {
        $config = $this->load->config('database');
        $dsn = 'mysql:dbname=' . $config['db'] . ';host=' . $config['host'] . ';port=' . $config['port'] . ';charset=' . $config['charset'];
        try {
            $db = new PDO($dsn, $config['username'], $config['password']);
            return $db;
        } catch (PDOExeption $e) {
            die('Hiba: <hr />' . $e);
        }
    }

    private function getCondition($table = null, $where = null, $delete = false, $limit = null, $skip = null, $order = null) // $where = array('column' => 'value', 'column2' => 'value2');
    {
        if ($table == null) {
            return false;
        } else {
            $sql = '';
            if ($delete) {
                $sql .= 'DELETE FROM `' . $table . '` ';
            } else {
                $sql .= 'SELECT * FROM `' . $table . '` ';
            }

            if ($where && is_array($where)) {
                $i = 1;
                $whereLength = count($where);
                $sql .= ' WHERE ';
                foreach ($where as $key => $value) {
                    $sql .= "`" . $key . "` LIKE '" . $value . "'";
                    if ($i < $whereLength) {
                        $sql .= " AND ";
                    }
                    $i++;
                }
            }

            if ($order && is_array($order)) {
                $sql .= " ORDER BY ";
                foreach ($order as $key => $value) {
                    $sql .= $key . " " . $value;
                }
            }

            if (!is_null($limit) && !is_null($skip)) {
                $sql .= ' LIMIT ' . $limit . ' OFFSET ' . $skip;
            }

            $sql .= ';';

            return $sql;
        }
    }

    private function removeNumericKey($result = null)
    {
        if (!empty($result) && is_array($result)) {
            $arrLength = count($result);
            for ($i = 0; $i < $arrLength; $i++) {
                foreach ($result[$i] as $key => $value) {
                    if (is_int($key)) {
                        unset($result[$i][$key]);
                    }
                }
            }
            return $result;
        } else {
            return false;
        }
    }
}
