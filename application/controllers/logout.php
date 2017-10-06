<?php
if (!defined('RESTRICTED')) {
    exit('No direct script access allowed!');
}
class Logout_Controller extends Core
{
    public function __construct()
    {
        parent::__construct();
        //$this->global->checkLoggedIn();
    }
    public function index($vars)//a router által továbbított paramétereket kapja
    {
        $SessObj = $this->load->helper('session');
        $SessObj->destroy_all_userdata();
        $UrlObj = $this->load->helper('url');
        $UrlObj->redirect('?page=homepage');
    }
}
