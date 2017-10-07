<?php
if (!defined('RESTRICTED')) {
    exit('No direct script access allowed!');
}
class Categories_Controller extends Core
{
    public function __construct()
    {
        parent::__construct();
        $this->global->checkLoggedIn();
    }
    public function index($vars)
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

        $data = array(
          'string' => 'valami',
          'url' => $this->load->helper('url'),
          'session' => $this->load->helper('session')
        );
        $this->load->view('categories', $TemplateData, $data);
    }
}
