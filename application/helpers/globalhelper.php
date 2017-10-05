<?php
/**
 * Nagy Balint
 * 2017. 08. 17.
 */
 if (!defined('RESTRICTED')) {
     exit('No direct script access allowed!');
 }
class GlobalHelper extends Loader
{
    public function __construct()
    {
        $this->load = new Loader;
    }

    public function test()
    {
        return 'auth';
    }

    public function checkLoggedIn()
    {
        //TODO check session logged in?
        $loggedin = true;
        if (!$loggedin) {
            $obj = $this->load->helper('url');
            $obj->redirect();
        }
    }
}
