<?php
if (!defined('RESTRICTED')) {
    exit('No direct script access allowed!');
}
class Login_Controller extends Core
{
    public function __construct()
    {
        parent::__construct();
    }
    public function index($vars)
    {
        $UrlObj = $this->load->helper('url');
        try {
            if (isset($_POST['username']) && isset($_POST['password']) && $_POST['username'] && $_POST['password']) {
                $un = strtolower($_POST['username']);
                $pw = $_POST['password'];
                $user = self::CheckUser($un, $pw);
                if ($user) {
                    $rank = $user['rank'];
                    $SessObj = $this->load->helper('session');
                    $SessObj->set_userdata('username', $un);
                    $SessObj->set_userdata('rank', $rank);
                    $SessObj->set_userdata('loggedin', true);
                    $SessObj->set_userdata('session_start', time());
                    $UrlObj->redirect('?page=categories');
                    return null;
                } else {
                    throw new Exception("A megadott felhasználónév jelszó páros nem megfelelő!", 5);
                }
            } else {
                throw new Exception("A belépéshez meg kell adni a felhasználónevet és a jelszót!", 4);
            }
        } catch (Exception $e) {
            $data = array(
              'file' => '/view/modals/notification.php',
              'title' => 'Sikertelen belépés!',
              'msg' => $e->getMessage(),
              'code' => $e->getCode(),
              'alertClass' => 'danger'
            );
            $SessObj = $this->load->helper('session');
            $SessObj->set_flashdata('notification', $data);
            $UrlObj->redirect('?page=homepage');
            return null;
        }
    }

    private function CheckUser($un = null, $pw = null)
    {
        if ($un && $pw) {
            $db = $this->load->helper('db');
            $query = $db->findOne('users', 'username', $un);
            if ($query) {
                $dbUn = $query[0]['username'];
                $dbPw = $query[0]['password'];
                $pw = hash_hmac('sha512', $pw, $un);
                if ($un === $dbUn && $pw === $dbPw) {
                    return $query[0];
                }
            }
        }
        return false;
    }
}
