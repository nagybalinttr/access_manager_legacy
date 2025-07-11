<?php
if (!defined('RESTRICTED')) {
    exit('No direct script access allowed!');
}
class User_Model extends Core
{
    public function __construct()
    {
        parent::__construct();
    }

    public function CreateUser($data = null)
    {
        if ($data) {
            $DbObj = $this->load->helper('db');
            $query = $DbObj->findOne('users', 'username', $data['username']);
            if (!$query) {
                $DbObj->insert('users', $data);
                return true;
            } else {
                return false;
            }
        }
        die("User_Model::CreateUser => Nincs bemeneti ertek");
    }

    public function CheckUN($un = null)
    {
        if ($un && preg_match("/^[a-z0-9]{5,15}+$/", $un)) {
            return true;
        }
        return false;
    }

    public function CheckPW($pw = null, $pw2 = null)
    {
        if ($pw && $pw2 && preg_match('/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,16}$/', $pw) && $pw === $pw2) {
            return true;
        }
        return false;
    }

    public function ExistskUser($un = null, $pw = null)
    {
        $CryptObj = $this->load->helper('crypt');
        if ($un && $pw) {
            $db = $this->load->helper('db');
            $query = $db->findOne('users', 'username', $un);
            if ($query) {
                $dbUn = $query[0]['username'];
                $dbPw = $query[0]['password'];
                $pw = $CryptObj->userPasswordCrypt($pw, $un);
                if ($un === $dbUn && $pw === $dbPw) {
                    return $query[0];
                }
            } else {
                return false;
            }
        } else {
            return false;
        }
    }
}
