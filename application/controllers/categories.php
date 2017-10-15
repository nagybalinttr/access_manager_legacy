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
        //var_dump($vars);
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
        /**
        * $TemplateData = array(
        *    'title' => 'Kezdőlap',
        *    'js' => array('path/file1', 'path/file2'),
        *    'css' => array('path/file1', 'path/file2')
        * );
        */
        $TemplateData = array(
            'title' => 'Kategóriák'
        );

        $SessObj = $this->load->helper('session');
        $un = $SessObj->get_userdata('username');

        $DbObj = $this->load->helper('db');
        $user = $DbObj->findOne('users', 'username', $un);
        $categories = $DbObj->findMore('categories', array('uid' => $user[0]['id']));

        for ($i=0; $i < count($categories); $i++) {
            $passwords = $DbObj->findMore('passwords', array('cid' => $categories[$i]['id']));
            $decoded = array();

            if ($passwords) {
                foreach ($passwords as $password) {
                    $values = array();
                    $fieldsName = unserialize(base64_decode($password['fields']));
                    $fieldsValue = array_reverse(unserialize(base64_decode($password['value'])));

                    for ($j = 0; $j < count($fieldsName); $j++) {
                        $values[] = array(
                            'name' => base64_decode($fieldsName[$j]),
                            'type' => unserialize(base64_decode($fieldsValue[$j]))['type'],
                            'value' => unserialize(base64_decode($fieldsValue[$j]))['value']
                        );
                    }

                    $decoded[] = array(
                        'id' => $password['id'],
                        'title' => $password['title'],
                        'values' => $values,
                        'comment' => $password['comment']
                    );
                }
            }

            $categories[$i]['SavedDatas'] = $decoded;
        }

        $data = array(
            'categories' => $categories,
            'session' => $this->load->helper('session')
        );

        $this->load->view('categories', $TemplateData, $data);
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
        try {
            $catName = null;
            if (!empty($_POST['catname'])) {
                $catName = $_POST['catname'];
                $DbObj = $this->load->helper('db');
                $query = $DbObj->findOne('categories', 'name', $catName);
                if (!$query) {
                    //létrehozás
                    $SessObj = $this->load->helper('session');
                    $un = $SessObj->get_userdata('username');
                    $user = $DbObj->findOne('users', 'username', $un);

                    $TextObj = $this->load->helper('text');
                    $slug = $TextObj->slug($catName);

                    $data = array(
                      'uid' => $user[0]['id'],
                      'name' => $catName,
                      'slug' => $slug
                    );

                    $insert = $DbObj->insert('categories', $data);

                    $data = array(
                      'file' => '/view/modals/notification.php',
                      'title' => 'Sikeres kategória létrehozás',
                      'msg' => $catName . ' kategória sikeresen létrehozva!',
                      'alertClass' => 'success',
                    );

                    $SessObj->set_flashdata('notification', $data);

                    $UrlObj->redirect('?page=categories');
                    return null;

                    if ($insert) {
                    } else {
                        throw new Exception("Hiba a mentés közben", 103);
                    }
                } else {
                    throw new Exception("A megadott kategória év már létezik!", 102);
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
                $DbObj = $this->load->helper('db');
                $issetCatName = $DbObj->findOne('categories', 'name', $catName);
                if (!$issetCatName) {
                    $where = array('id' => $cid);
                    $data = array('name' => $catName);
                    $query = $DbObj->modify('categories', $where, $data);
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
                } else {
                    throw new Exception("A megadott kategória név már foglalt!", 403);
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
