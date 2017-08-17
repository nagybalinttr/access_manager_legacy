<?php
if (!defined('RESTRICTED')) {
    exit('No direct script access allowed!');
}
class Default_Controller extends Core
{
    public function index($vars)//a router által továbbított paramétereket kapja
    {
        $data = array(
        'title' => 'cím',
        'text' => 'message'
      );
        $this->load->view('default', $data, null);
    }
}
