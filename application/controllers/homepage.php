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

        //$obj = $this->load->helper('session');
        //$obj->destroy_all_userdata();
        /*
        $obj->set_userdata('elso', 12);
        $obj->set_userdata('masodik', array(0,1,2,3,4));
        $obj->set_userdata('harmadik', array(5,6,7,8,9));
        print_r($obj->get_userdata());
        $obj->set_userdata('elso', 1);
        echo '<hr />';
        print_r($obj->get_userdata());
        echo '<hr />';
        echo $obj->get_userdata('elso');

        $obj->unset_userdata('masodik');
        print_r($obj->userdata());
        die;
        $obj->set_flashdata('teszt', array(1,2,3,4));
        var_dump($obj->flashdata('teszt'));
        die;
        */

        $this->load->append_modal('login');
        $this->load->append_modal('registration');
        //$this->load->append_js('bootstrap.js');
        $this->load->view('home', $TemplateData, $data);
    }
}
