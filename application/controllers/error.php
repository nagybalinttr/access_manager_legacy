<?php
if (!defined('RESTRICTED')) {
    exit('No direct script access allowed!');
}
class Error_Controller extends Core
{
    public function __construct()
    {
        parent::__construct();
        //$this->global->checkLoggedIn();
    }
    public function index($vars)//a router által továbbított paramétereket kapja
    {
      echo '404';
    }
}
