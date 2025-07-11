<?php
if (!defined('RESTRICTED')) {
    exit('No direct script access allowed!');
}
class Error_Controller extends Core
{
    public function __construct()
    {
        parent::__construct();
    }
    public function index($vars)//a router által továbbított paramétereket kapja
    {
      $TemplateData = array(
          'title' => '404',
          'css' => array('assets/css/error.css'),
      );

      $data = array(
        'url' => $this->load->helper('url'),
      );
      $this->load->view('error/404', $TemplateData, $data);
    }
}
