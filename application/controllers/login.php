<?php
if (!defined('RESTRICTED')) {
    exit('No direct script access allowed!');
}
class Login_Controller extends Core
{
    public function __construct()
    {
        parent::__construct();
        //$this->global->checkLoggedIn();
    }
    public function index($vars)//a router által továbbított paramétereket kapja
    {
      $UrlObj = $this->load->helper('url');
        if (isset($_POST['username']) && isset($_POST['password'])) {
          $username = $_POST['username'];
          $pw = $_POST['password'];
          //TODO check un and pass
            $SessObj = $this->load->helper('session');
            $SessObj->set_userdata('username', $username);
            $SessObj->set_userdata('loggedin', true);
            
            $UrlObj->redirect('?page=design');
            return null;
        }
        $UrlObj->redirect('?page=homepage');

    }
}
