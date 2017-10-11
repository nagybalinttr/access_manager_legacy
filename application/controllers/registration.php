<?php
if (!defined('RESTRICTED')) {
    exit('No direct script access allowed!');
}
class Registration_Controller extends Core
{
    public function __construct()
    {
        parent::__construct();
    }
    public function index($vars)
    {
        try {
            if (isset($_POST['username']) && isset($_POST['password']) && isset($_POST['password2']) && $_POST['username'] && $_POST['password'] && $_POST['password2']) {
                $un = strtolower($_POST['username']);
                $RawPW = $_POST['password'];
                $RawPW2 = $_POST['password2'];
                if (self::CheckUN($un) && self::CheckPW($RawPW, $RawPW2)) {
                    $pw = hash_hmac('sha512', $RawPW, $un);
                    $data = array(
                      'username' => $un,
                      'password' => $pw,
                      'rank' => 1,
                      'reg_date' => date('Y-m-d H:i:s')
                    );
                    $cUser = self::CreateUser($data);
                    if ($cUser) {
                        $data = array(
                          'file' => '/view/modals/notification.php',
                          'title' => 'Sikeres regisztráció!',
                          'msg' => 'Sikeresen regisztráltál!<br />Most már bejelentkezhetszt a megadott felhasználónévvel és jelszóval!',
                          'alertClass' => 'success'
                        );
                        $SessObj = $this->load->helper('session');
                        $SessObj->set_flashdata('notification', $data);

                        $UrlObj = $this->load->helper('url');
                        $UrlObj->redirect('?page=homepage');
                        return null;
                    } else {
                        throw new Exception("Ez a felhasználó név már foglalt!", 1);
                    }
                } else {
                    if (!self::CheckUN($un)) {
                        throw new Exception("Nem megfelelő a felhasználó név.", 2);
                    }
                    if (!self::CheckPW($pw, $pw2)) {
                        throw new Exception("Nem megfelelő a jelszó.", 3);
                    }
                }
            } else {
                throw new Exception("Az összes mező kitöltése kötelező!", 0);
            }
        } catch (Exception $e) {
            $data = array(
              'file' => '/view/modals/notification.php',
              'title' => 'Hiba a regisztráció közben!',
              'msg' => $e->getMessage(),
              'code' => $e->getCode(),
              'alertClass' => 'danger'
            );

            $SessObj = $this->load->helper('session');
            $SessObj->set_flashdata('notification', $data);

            $UrlObj = $this->load->helper('url');
            $UrlObj->redirect('?page=homepage');
            return null;
        }
    }

    private function CreateUser($data = null)
    {
        $db = $this->load->helper('db');
        if ($data) {
            //elso lepes: ellenorizni hogy letezik-e a user
            $query = $db->findOne('users', 'username', $data['username']);
            //masodik.: ha nem letezik akkor beszuras ha letezik hiba dobas
            if (!$query) {
                $db->insert('users', $data);
                return true;
            } else {
                return false;
            }
        }
        die("Registration_Controller::CreateUser => Nincs bemeneti ertek");
    }

    private function CheckUN($un = null)
    {
        if ($un && preg_match("/^[a-z0-9]{5,15}+$/", $un)) {
            return true;
        }
        return false;
    }

    private function CheckPW($pw = null, $pw2 = null)
    {
        if ($pw && $pw2 && preg_match('/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,16}$/', $pw) && $pw === $pw2) {
            return true;
        }
        return false;
    }
}
