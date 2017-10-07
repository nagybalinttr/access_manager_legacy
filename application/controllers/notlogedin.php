<?php
if (!defined('RESTRICTED')) {
    exit('No direct script access allowed!');
}
class Notlogedin_Controller extends Core
{
  public function __construct()
  {
    parent::__construct();
  }
  public function index($vars)//a router által továbbított paramétereket kapja
  {
      $this->load->append_modal('login');
      $this->load->append_modal('registration');
      $this->load->view('not_loged_in', $data, $templateDatas);
  }
}
