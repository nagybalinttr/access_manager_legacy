<?php
if (!defined('RESTRICTED')) {
    exit('No direct script access allowed!');
}
class Search_Controller extends Core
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
            'title' => 'Keresési eredmények',
            'js' => array(
              'assets/js/clipboard.min.js',
              'assets/js/viewpasswords.js',
              'assets/js/copytoclipboard.js?ver='.time(), //TODO
              'assets/js/categoriescollapse.js'
            )
            //'css' => array('asd.css', 'asd2.css')
        );

        $rawString = $_POST['categorysearch'];
        $UrlObj = $this->load->helper('url');

        if (!empty($rawString) && strlen($rawString) >= 3) {
            $DbObj = $this->load->helper('db');
            $TextObj = $this->load->helper('text');

            $PwModel = $this->load->model('password');

            $uid = $this->global->getUID();
            $sql = "SELECT categories.name AS catname, ";
            $sql .= "passwords.id AS pwid, passwords.cid, passwords.title, ";
            $sql .= "passwords.fields, passwords.value, passwords.comment ";
            $sql .= "FROM categories JOIN passwords ON categories.id = passwords.cid WHERE categories.uid = " . $uid . ";";
            $mergedDatas = $DbObj->customSQL($sql);

            for ($i = 0; $i < count($mergedDatas); $i++) {
                $fields = $mergedDatas[$i]['fields'];
                $value = $mergedDatas[$i]['value'];
                $mergedDatas[$i]['SavedDatas'] = $PwModel->decrypt(array('fields' => $fields, 'value' => $value));
                unset($mergedDatas[$i]['fields']);
                unset($mergedDatas[$i]['value']);
            }

            //lekert adatok leszurese a keresett kifejezesre
            $SearchableString = $TextObj->slug($rawString);
            $i = 0;
            $results = array();
            foreach ($mergedDatas as $mergeData) {
                foreach ($mergeData as $key => $value) {
                    if (!is_array($value) && !empty($value)) {
                        $item = $TextObj->slug($value);
                        if (stristr($item, $SearchableString)) {
                            $results[] = $mergedDatas[$i];
                        }
                    } elseif (is_array($value) && !empty($value)) {
                        for ($x = 0; $x < count($value); $x++) {
                            foreach ($value[$x] as $subKey => $subValue) {
                                if (!empty($subValue)) {
                                    $item = $TextObj->slug($subValue);
                                    if (stristr($item, $SearchableString)) {
                                        $results[] = $mergedDatas[$i];
                                    }
                                }
                            }
                        }
                    }
                }
                $i++;
            }
            unset($mergedDatas);

            //duplikaciok kiszurese
            $tmp = array();
            $filtered = array();
            for ($i = 0; $i < count($results); $i++) {
                $pwid = $results[$i]['pwid'];
                if (!array_search($pwid, $tmp)) {
                    $tmp[] = $pwid;
                    $filtered[] = $results[$i];
                } else {
                    unset($results[$i]);
                }
            }
            unset($tmp);

            //ujraindexeles
            $tmp = $filtered;
            $results = null;
            foreach ($tmp as $item) {
                $results[] = array(
                  'cid' => $item['cid'],
                  'catname' => $item['catname'],
                  'data' => array(
                    'pwid' => $item['pwid'],
                    'title' => $item['title'],
                    'comment' => $item['comment'],
                    'access' => $item['SavedDatas']
                  )
                );
            }
            unset($tmp);

            //kategoriak osszevonasa
            $targets = 0;
            $shortedResults = array();
            for ($i = 0; $i < count($results); $i++) {
                $cid = $results[$i]['cid'];
                if (!array_key_exists($cid, $shortedResults)) {
                    $data = null;
                    for ($j = 0; $j < count($results); $j++) {
                        if ($cid == $results[$j]['cid']) {
                            $data[] = array(
                              'pwid' => $results[$j]['data']['pwid'],
                              'title' => $results[$j]['data']['title'],
                              'access' => $results[$j]['data']['access'],
                              'comment' => $results[$j]['data']['comment']
                            );
                            $targets++;
                        }
                    }

                    $shortedResults[$cid] = array(
                      'cid' => $cid,
                      'catname' => $results[$i]['catname'],
                      'data' => $data
                    );
                }
            }
            //ujraindexeles
            $tmp = null;
            $tmp = $shortedResults;
            $shortedResults = null;
            foreach ($tmp as $item) {
                $shortedResults[] = $item;
            }


            $data = array(
              'url' => $urlObj,
              'text' => $this->load->helper('text'),
              'session' => $this->load->helper('session'),
              'results' => $shortedResults,
              'targets' => $targets
            );

            $this->load->append_modal('copy');
            $this->load->view('search', $TemplateData, $data);
        } else {
            $data = array(
              'file' => '/view/modals/notification.php',
              'title' => 'Túl rövid a megadott kifejezés',
              'msg' => 'Minimum 3 karaktert adj meg!',
              'alertClass' => 'danger'
            );

            $SessObj = $this->load->helper('session');
            $SessObj->set_flashdata('notification', $data);

            $UrlObj->redirect('?page=categories');
        }
    }
}
