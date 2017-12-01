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
        if (isset($_GET['method']) && $_GET['method']) {
            switch ($_GET['method']) {
              case 'newcategories': self::newcategories(); break;
              case 'savecategory': self::savecategory(); break;
              case 'deletecategory': self::deletecategory(); break;
              case 'modifycategory': self::modifycategory(); break;
              case 'savemodifycategory': self::savemodifycategory(); break;

              default: self::listCategories(); break;
            }
        } else {
            self::listCategories();
        }
    }

    private function listCategories()
    {
        $TemplateData = array(
            'title' => 'Kategóriák',
            'js' => array(
              'assets/js/clipboard.min.js',
              'assets/js/viewpasswords.js',
              'assets/js/copytoclipboard.js?ver='.time(), //TODO
              'assets/js/categoriescollapse.js'
            )
        );
        try {
            $CatModel = $this->load->model('categories');

            $page = !empty($_GET['p']) ? $_GET['p'] : 0;
            $count = $CatModel->count();

            $limit = 10;
            $skip = $limit * $page;
            $pages = ceil($count / $limit);

            $categories = $CatModel->get($limit, $skip); //TODO limites lekérdezés

            $PwModel = $this->load->model('password');
            $DecodedCategories = $PwModel->read($categories);

            $data = array(
                'categories' => $DecodedCategories,
                'session' => $this->load->helper('session'),
                'text' => $this->load->helper('text'),
                'url' => $this->load->helper('url'),
                'page' => $page,
                'pages' => $pages
            );

            $this->load->view('categories/categories', $TemplateData, $data);
        } catch (Exception $e) {
            $data = array(
              'file' => '/view/modals/notification.php',
              'title' => 'Hiba',
              'msg' => $e->getMessage(),
              'code' => $e->getCode(),
              'alertClass' => 'danger',
            );

            $SessObj = $this->load->helper('session');
            $SessObj->set_flashdata('notification', $data);

            $data = array(
                'session' => $this->load->helper('session')
            );

            $this->load->view('categories/categories', $TemplateData, $data);
        }
    }

    private function newcategories()
    {
        $TemplateData = array(
            'title' => 'Új kategória létrehozás'
        );

        $data = array();

        $this->load->view('categories/newcategory', $TemplateData, $data);
    }

    private function savecategory()
    {
        $UrlObj = $this->load->helper('url');
        $SessObj = $this->load->helper('session');
        try {
            $catName = null;
            if (!empty($_POST['catname'])) {
                $catName = $_POST['catname'];
                $DbObj = $this->load->helper('db');
                $uid = $this->global->getUID();

                $query = $DbObj->findMore('categories', array('uid' => $uid, 'name' => $catName));
                if (!$query) {
                    $CatModel = $this->load->model('categories');
                    $insert = $CatModel->save($catName);
                    if ($insert) {
                        $data = array(
                          'file' => '/view/modals/notification.php',
                          'title' => 'Sikeres kategória létrehozás',
                          'msg' => $catName . ' kategória sikeresen létrehozva!',
                          'alertClass' => 'success',
                        );
                        $SessObj->set_flashdata('notification', $data);
                        $UrlObj->redirect('?page=categories');
                    }
                } else {
                    throw new Exception("A megadott kategória név már létezik!", 102);
                }
            } else {
                throw new Exception("A kategória név megadása kötelező!", 101);
            }
        } catch (Exception $e) {
            $data = array(
              'file' => '/view/modals/notification.php',
              'title' => 'Hiba a ketgória mentése közben!',
              'msg' => $e->getMessage(),
              'code' => $e->getCode(),
              'alertClass' => 'danger',
            );

            $SessObj = $this->load->helper('session');
            $SessObj->set_flashdata('notification', $data);
            $UrlObj->redirect('?page=categories');

            return null;
        }
    }

    private function deletecategory()
    {
        $UrlObj = $this->load->helper('url');
        try {
            if (!empty($_GET['cid'])) {
                $cid = $_GET['cid'];
                $DbObj = $this->load->helper('db');
                $issetCatID = $DbObj->findOne('categories', 'id', $cid);
                if ($issetCatID) {
                    $queryPw = $DbObj->delete('passwords', array('cid' => $cid));
                    if ($queryPw) {
                        $queryCat = $DbObj->delete('categories', array('id' => $cid));
                        if ($queryCat) {
                            throw new Exception("Sikeresen törölte a katagóriát!", 203);
                        }
                    }
                } else {
                    throw new Exception("Hiba a kategória törlése közben", 202);
                }
            } else {
                throw new Exception("Hiba a kategória törlése közben", 201);
            }
        } catch (Exception $e) {
            $SessObj = $this->load->helper('session');
            $data = array();
            if ($e->getCode() === 203) {
                $data = array(
                  'file' => '/view/modals/notification.php',
                  'title' => 'Sikeres törlés!',
                  'msg' => $e->getMessage(),
                  'alertClass' => 'danger'
                );
                $SessObj->set_flashdata('notification', $data);
            } else {
                $data = array(
                  'file' => '/view/modals/notification.php',
                  'title' => 'Hiba a katgória törlése közben!',
                  'msg' => $e->getMessage(),
                  'code' => $e->getCode(),
                  'alertClass' => 'danger'
                );
                $SessObj->set_flashdata('notification', $data);
            }

            $UrlObj->redirect('?page=categories');

            return null;
        }
    }

    private function modifycategory()
    {
        $UrlObj = $this->load->helper('url');
        $SessObj = $this->load->helper('session');
        try {
            if (!empty($_GET['cid'])) {
                $cid = $_GET['cid'];
                $DbObj = $this->load->helper('db');
                $cat = $DbObj->findOne('categories', 'id', $cid);

                if ($cat) {
                    /**
                    * $TemplateData = array(
                    *    'title' => 'Kezdőlap',
                    *    'js' => array('path/file1', 'path/file2'),
                    *    'css' => array('path/file1', 'path/file2')
                    * );
                    */
                    $TemplateData = array(
                        'title' => 'Kategória módosítás'
                    );

                    $data = array(
                        'category' => $cat
                    );
                    $SessObj->unset_flashdata('cid');
                    $SessObj->set_flashdata('cid', $cid);
                    $this->load->view('categories/newcategory', $TemplateData, $data);
                } else {
                    throw new Exception("A keresett kategória nem található.", 302);
                }
            } else {
                throw new Exception("Hiba lépett fel a kategória betöltése közben.", 301);
            }
        } catch (Exception $e) {
            $data = array(
              'file' => '/view/modals/notification.php',
              'title' => 'Hiba a katgória törlése közben!',
              'msg' => $e->getMessage(),
              'code' => $e->getCode(),
              'alertClass' => 'danger'
            );
            $SessObj->set_flashdata('notification', $data);
            $UrlObj->redirect('?page=categories');
        }
    }

    private function savemodifycategory()
    {
        $UrlObj = $this->load->helper('url');
        $SessObj = $this->load->helper('session');
        try {
            $cid = $SessObj->flashdata('cid');
            $SessObj->unset_flashdata('cid');
            if (!empty($_POST['catname']) && $cid) {
                $catName = $_POST['catname'];
                $CatModel = $this->load->model('categories');
                $query = $CatModel->modify($cid, $catName);

                if ($query) {
                    $data = array(
                      'file' => '/view/modals/notification.php',
                      'title' => 'Sikeres módosítás!',
                      'msg' => 'Sikeresen módosítottad a kategóriát!<br />Az új név: "'.$catName.'"',
                      'alertClass' => 'success'
                    );
                    $SessObj->set_flashdata('notification', $data);
                    $UrlObj->redirect('?page=categories');
                } else {
                    throw new Exception("Hiba a kategória módosítása közben.", 404);
                }
            } elseif (empty($_POST['catname'])) {
                throw new Exception("Nem adtál meg kategória nevet.", 402);
            } else {
                throw new Exception("Hiba a kategória módosítása közben.", 401);
            }
        } catch (Exception $e) {
            $data = array(
              'file' => '/view/modals/notification.php',
              'title' => 'Hiba a katgória módosítása közben!',
              'msg' => $e->getMessage(),
              'code' => $e->getCode(),
              'alertClass' => 'danger'
            );
            $SessObj->set_flashdata('notification', $data);
            $UrlObj->redirect('?page=categories');
        }
    }
}
