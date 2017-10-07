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
            $UrlObj = $this->load->helper('url');
            $UrlObj->redirect('?page=notlogedin');
            return null;
        }
        return true;
    }

    public function LoggedIn()
    {
        $SessObj = $this->load->helper('session');
        $UserData = $SessObj->get_userdata();
        $loggedin = $UserData['loggedin'];
        if (!$loggedin) {
            return false;
        }
        return true;
    }
}
