<?php
if (!defined('RESTRICTED')) {
    exit('No direct script access allowed!');
}
class Homepage_Controller extends Core
{
    public function index($vars)//a router által továbbított paramétereket kapja
    {
        $data = array(
            'title' => 'Kezdőlap',
            'text' => 'Kezdőlap'
        );
        $this->load->view('home', $data, null);
    }
}
