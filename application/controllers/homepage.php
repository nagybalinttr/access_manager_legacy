<?php
if (!defined('RESTRICTED')) {
    exit('No direct script access allowed!');
}
class Homepage_Controller extends Core
{
    public function __construct()
    {
        parent::__construct();
    }
    public function index($vars)//a router által továbbított paramétereket kapja
    {
        /**
        * $TemplateData = array(
        *    'title' => 'Kezdőlap',
        *    'js' => array('path/file1', 'path/file2'),
        *    'css' => array('path/file1', 'path/file2')
        * );
        */
        $TemplateData = array(
            'title' => 'Kezdőlap',
            'js' => array('asd.js', 'asd2.js'),
            'css' => array('asd.css', 'asd2.css')
        );

        $data = 'egy sztring';

        $this->load->view('home', $TemplateData, $data);
    }
}
