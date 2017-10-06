<?php
if (!defined('RESTRICTED')) {
    exit('No direct script access allowed!');
}
class Design_Controller extends Core
{
    public function __construct()
    {
      parent::__construct();
      $this->global->checkLoggedIn();
    }
    public function index($vars)//a router által továbbított paramétereket kapja
    {
        $config = $this->load->config('default');

        $templateDatas = array(
          'title' => 'Template class',
          'meta' => array(
            'attribute' => 'value',
            'attribute2' => 'value2',
            array(
              'dAtribute' => 'value',
              'dAtribute2' => 'value2'
            ),
            'attribute2' => 'value2',
          ),
          'css' => array('test.css', 'test2.css'), //source Path
          'js' => array('test1.js', 'test2.js') //source Path
        );

          $data = array(
          'text' => 'message'
        );
        $this->load->view('design', $data, $templateDatas);
    }
}
