<?php
if (!defined('RESTRICTED')) {
    exit('No direct script access allowed!');
}
class Default_Controller extends Core
{
    public function __construct()
    {
        parent::__construct();
        $this->global->checkLoggedIn();
    }
    public function index($vars)//a router által továbbított paramétereket kapja
    {
        $TemplateData = array(
        'title' => 'cím',
        'js' => 'asd.js',
        'css' => 'asd.css'
      );
        $this->load->view('default', $TemplateData, null);
    }
}
