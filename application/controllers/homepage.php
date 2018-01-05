<?php
if (!defined('RESTRICTED')) {
    exit('No direct script access allowed!');
}
class Homepage_Controller extends Core
{
    public function __construct()
    {
        parent::__construct();
        //$this->global->checkLoggedIn();
    }
    public function index($vars)//a router által továbbított paramétereket kapja
    {
        if ($this->global->LoggedIn()) {
            $UrlObj = $this->load->helper('url');
            $UrlObj->redirect('?page=categories');
        }

        /**
        * $TemplateData = array(
        *    'title' => 'Kezdőlap',
        *    'js' => array('path/file1', 'path/file2'),
        *    'css' => array('path/file1', 'path/file2')
        * );
        */
        $TemplateData = array(
            'title' => 'Kezdőlap'
        );

        $data = array(
          'string' => 'valami',
          'url' => $this->load->helper('url'),
          'session' => $this->load->helper('session')
        );

        $this->load->append_modal('login');
        $this->load->append_modal('registration');
        $this->load->append_js('img-viewer.js');
        $this->load->view('home', $TemplateData, $data);
    }
}
