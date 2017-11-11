<?php
/**
 * Nagy Balint
 * 2017. 10. 05.
 */
 if (!defined('RESTRICTED')) {
     exit('No direct script access allowed!');
 }
class Global_Helper extends Loader
{
    public function __construct()
    {
        $this->load = new Loader;
    }

    public function checkLoggedIn()
    {
        if (!self::LoggedIn()) {
            $data = array(
              'file' => '/view/modals/notification.php',
              'title' => 'Nem vagy bejelentkezve!',
              'msg' => 'Ennek a menüpontnak az eléréséhez be kell jelentkezned!',
              'code' => 1,
              'alertClass' => 'danger'
            );
            $SessObj = $this->load->helper('session');
            $SessObj->unset_flashdata('notification');
            $SessObj->set_flashdata('notification', $data);
            $UrlObj = $this->load->helper('url');
            $UrlObj->redirect('?page=homepage');
            return false;
        }
        return true;
    }

    public function LoggedIn()
    {
        $SessObj = $this->load->helper('session');
        $LoggedIn = $SessObj->get_userdata('loggedin');
        $SessionStart = $SessObj->get_userdata('session_start');
        $config = $this->load->config('default');
        if ($LoggedIn && ($SessionStart + $config['sessionlifetime']) > time()) { //TODO read config file session lifetime
            return true;
        } else {
            $SessObj->unset_userdata();
            return false;
        }
    }

    public function getUID()
    {
        $SessObj = $this->load->helper('session');
        $DbObj = $this->load->helper('db');
        $un = $SessObj->get_userdata('username');
        $user = $DbObj->findOne('users', 'username', $un);

        return $user[0]['id'];
    }
}
