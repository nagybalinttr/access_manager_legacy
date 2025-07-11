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
            if (!empty($_POST['username']) && !empty($_POST['password']) && !empty($_POST['password2'])) {
                $UserModel = $this->load->model('user');
                $CryptObj = $this->load->helper('crypt');

                $un = strtolower($_POST['username']);
                $RawPW = $_POST['password'];
                $RawPW2 = $_POST['password2'];
                if ($UserModel->CheckUN($un) && $UserModel->CheckPW($RawPW, $RawPW2)) {
                    $pw = $CryptObj->userPasswordCrypt($RawPW, $un);
                    $data = array(
                      'username' => $un,
                      'password' => $pw,
                      'rank' => 1,
                      'reg_date' => date('Y-m-d H:i:s')
                    );
                    $cUser = $UserModel->CreateUser($data);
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
                        throw new Exception("Ez a felhasználó név már foglalt!", 203);
                    }
                } else {
                    if (!$UserModel->CheckUN($un)) {
                        throw new Exception("Nem megfelelő a felhasználó név.", 201);
                    }
                    if (!$UserModel->CheckPW($pw, $pw2)) {
                        throw new Exception("Nem megfelelő a jelszó.", 202);
                    }
                }
            } else {
                throw new Exception("Az összes mező kitöltése kötelező!", 200);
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
}
