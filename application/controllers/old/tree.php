<?php
if (!defined('RESTRICTED')) {
    exit('No direct script access allowed!');
}
class Tree_Controller extends Core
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
          'title' => 'Családfa design',
          /*
          'meta' => array(
            'attribute' => 'value',
            'attribute2' => 'value2',
            array(
              'dAtribute' => 'value',
              'dAtribute2' => 'value2'
            ),
            'attribute2' => 'value2',
          ),
          */
          'css' => array('assets/css/tree.css'), //source Path
          'js' => array('assets/js/tooltips.js', 'assets/js/popover.js') //source Path
        );

        $tree = array(
          array('id' => 1, 'pid' => null, 'name' => 'szulo'),
          array('id' => 2, 'pid' => 1, 'name' => 'gyerek1'),
          array('id' => 3, 'pid' => 1, 'name' => 'gyerek2'),
          array('id' => 4, 'pid' => 2, 'name' => 'unoka (gy1)'),
          array('id' => 5, 'pid' => 3, 'name' => 'unoka1 (gy2)'),
          array('id' => 6, 'pid' => 3, 'name' => 'unoka2 (gy2)'),
          array('id' => 7, 'pid' => 3, 'name' => 'unoka3 (gy2)'),
          array('id' => 8, 'pid' => 6, 'name' => 'dedunoka1 (u2)'),
          array('id' => 9, 'pid' => 6, 'name' => 'dedunoka2 (u2)'),
          array('id' => 10, 'pid' => 6, 'name' => 'dedunoka3 (u2)')
        );

        $ido = microtime(true);
        function getChildrens($data, $id)
        {
            $childs = null;
            if ($id && array_search($id, array_column($data, 'pid'))) {
                foreach ($data as $row) {
                    if ($id == $row['pid']) {
                        $childs[] = array(
                    'id' => $row['id'],
                    'pid' => $row['pid'],
                    'name' => $row['name'],
                    'childs' => getChildrens($data, $row['id'])
                  );
                    }
                }
            }

            return $childs;
        }

        function makeTree($data, $root)
        {
            $fa = array(
            'id' => $data[$root]['id'],
            'pid' => $data[$root]['pid'],
            'name' => $data[$root]['name'],
            'childs' => getChildrens($data, $data[$root]['id'])
          );
            return $fa;
        }

        $time = microtime(true) - $_SERVER["REQUEST_TIME_FLOAT"];

        //echo "<br />Did nothing in $time seconds\n";die;

        $data = array(
          'text' => 'message',
          'tree' => makeTree($tree, 0)
        );
        $this->load->view('tree', $data, $templateDatas);
    }
}
