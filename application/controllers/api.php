<?php
if (!defined('RESTRICTED')) {
    exit('No direct script access allowed!');
}
class Api_Controller extends Core
{
    public function __construct()
    {
        parent::__construct();
        $GlobalObj = $this->load->helper('global');
        if (!$GlobalObj->LoggedIn()) {
          echo 'false';
          die;
        }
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
        if (isset($_GET['method']) && $_GET['method']) {
            switch ($_GET['method']) {
              case 'sessionend': self::sessionend(); break;
              case 'pwdata': self::pwdata(); break;

              default: exit(1); break;
            }
        } else {
            exit(1);
        }
    }

    public function sessionend()
    {
      $SessObj = $this->load->helper('session');
      $start = $SessObj->get_userdata('session_start');
      $config = $this->load->config('default');
      $end = $config['sessionlifetime'] - (time() - $start);
      echo $end;
    }

    public function pwdata()
    {
      echo json_encode($this->load->config('password'));
    }
}
