<?php
if (!defined('RESTRICTED')) {
    exit('No direct script access allowed!');
}
class Password_Controller extends Core
{
    public function __construct()
    {
        parent::__construct();
        $this->global->checkLoggedIn();
    }
    public function index($vars)
    {
        try {
            $method = isset($vars['method']) ? $vars['method'] : null;
            $cid = isset($vars['cid']) ? $vars['cid'] : null;
            $id = isset($vars['id']) ? $vars['id'] : null;
            switch ($method) {
              case 'add':
                self::add($cid);
              break;
              case 'savenewpassword': self::savenewpassword($cid); break;
              case 'modify': self::modify($id); break;
              case 'savemodifygroup': self::savemodifygroup(); break;
              case 'delete': self::delete($id); break;

              default:
                throw new Exception("A keresett metódus nem található!", 501);
              break;
            }
        } catch (Exception $e) {
            $SessObj = $this->load->helper('session');
            $UrlObj = $this->load->helper('url');

            $data = array(
              'file' => '/view/modals/notification.php',
              'title' => 'Hiba lépett fel!',
              'msg' => $e->getMessage(),
              'code' => $e->getCode(),
              'alertClass' => 'danger',
            );

            $SessObj = $this->load->helper('session');
            $SessObj->set_flashdata('notification', $data);
            $UrlObj->redirect('?page=categories');
        }
    }

    private function add($cid = null)
    {
        try {
            if ($cid) {
                /**
                * $TemplateData = array(
                *    'title' => 'Kezdőlap',
                *    'js' => array('path/file1', 'path/file2'),
                *    'css' => array('path/file1', 'path/file2')
                * );
                */
                $TemplateData = array(
                    'title' => 'Kategóriák',
                    'js' => array(
                      'assets/js/dinamicform.js?ver='.time(), //TODO
                      'assets/js/passwordgenerator.js?ver='.time(), //TODO
                      'assets/js/modifygroup.js?ver='.time() //TODO
                    )
                );

                $data = array('cid' => $cid);

                $this->load->view('password', $TemplateData, $data);
            } else {
                throw new Exception("Nem található a kategória.", 601);
            }
        } catch (Exception $e) {
            $SessObj = $this->load->helper('session');
            $UrlObj = $this->load->helper('url');

            $data = array(
              'file' => '/view/modals/notification.php',
              'title' => 'Hiba lépett fel!',
              'msg' => $e->getMessage(),
              'code' => $e->getCode(),
              'alertClass' => 'danger',
            );

            $SessObj = $this->load->helper('session');
            $SessObj->set_flashdata('notification', $data);
            $UrlObj->redirect('?page=categories');
        }
    }

    private function savenewpassword($cid = null)
    {
        $UrlObj = $this->load->helper('url');
        $SessObj = $this->load->helper('session');
        try {
            if ($cid) {
                $PwModel = $this->load->model('password');
                $insert = $PwModel->save($cid);

                if ($insert) {
                    $DbObj = $this->load->helper('db');
                    $query = $DbObj->insert('passwords', $insert);
                    if ($query) {
                        $data = array(
                          'file' => '/view/modals/notification.php',
                          'title' => 'Sikeres mentés!',
                          'msg' => 'Sikeresen elmentettük a megadott adatokat.',
                          'alertClass' => 'success',
                        );

                        $SessObj = $this->load->helper('session');
                        $SessObj->set_flashdata('notification', $data);
                        $UrlObj->redirect('?page=categories');
                    } else {
                        throw new Exception("Hiba lépett fel a mentés közben", 1);
                    }
                } else {
                    throw new Exception("Hiba az adatok mentése közben!", 612);
                }
            } else {
                throw new Exception("Hiányzó adat!", 611);
            }
        } catch (Exception $e) {
            $data = array(
              'file' => '/view/modals/notification.php',
              'title' => 'Hiba lépett fel!',
              'msg' => $e->getMessage(),
              'code' => $e->getCode(),
              'alertClass' => 'danger',
            );

            $SessObj = $this->load->helper('session');
            $SessObj->set_flashdata('notification', $data);
            $UrlObj->redirect('?page=categories');
        }
    }

    private function modify($id = null)
    {
        $UrlObj = $this->load->helper('url');
        $SessObj = $this->load->helper('session');
        try {
            if (!empty($id)) {
                $DbObj = $this->load->helper('db');
                $PwModel = $this->load->model('password');
                $CodedDataPack = $DbObj->findOne('passwords', 'id', $id);
                $dataPack = $PwModel->read($CodedDataPack, 'id');

                /**
                * $TemplateData = array(
                *    'title' => 'Kezdőlap',
                *    'js' => array('path/file1', 'path/file2'),
                *    'css' => array('path/file1', 'path/file2')
                * );
                */
                $TemplateData = array(
                    'title' => 'Hozzáférés módosítás',
                    'js' => array('assets/js/modifygroup.js?ver='.time()) //TODO remove timestamp
                );

                $data = array('DataPack' => $dataPack);
                $this->load->view('categories/modifygroup', $TemplateData, $data);
            } else {
                throw new Exception("A módosítandó hozzáférés nem található!", 1);
            }
        } catch (Exception $e) {
            $data = array(
              'file' => '/view/modals/notification.php',
              'title' => 'Hiba a hozzáférés módosítása közben!',
              'msg' => $e->getMessage(),
              'code' => $e->getCode(),
              'alertClass' => 'danger'
            );
            $SessObj->set_flashdata('notification', $data);
            $UrlObj->redirect('?page=categories');
        }
    }

    private function savemodifygroup()
    {
        $UrlObj = $this->load->helper('url');
        $SessObj = $this->load->helper('session');
        try {
            if (!empty($_POST['cid']) && !empty($_POST['id'])) {
                $cid = $_POST['cid'];
                $id = $_POST['id'];
                $PwModel = $this->load->model('password');
                $data = $PwModel->save($cid);
                if ($data) {
                    $DbObj = $this->load->helper('db');
                    $modify = $DbObj->modify('passwords', array('id' => $id), $data);
                    if ($modify) {
                        $data = array(
                          'file' => '/view/modals/notification.php',
                          'title' => 'Sikeres módosítás!',
                          'msg' => 'Sikeresen módosítottad a hozzáférést!',
                          'alertClass' => 'success'
                        );
                        $SessObj->set_flashdata('notification', $data);
                        $UrlObj->redirect('?page=categories');
                    } else {
                        throw new Exception("Hiba mentés közben", 1111); //TODO
                    }
                } else {
                    throw new Exception("Hiba mentés közben", 11112); //TODO
                }
            } else {
                throw new Exception("Hiba mentés közben", 11114); //TODO
            }
        } catch (Exception $e) {
            $data = array(
              'file' => '/view/modals/notification.php',
              'title' => 'Hiba a hozzáférés mentése közben!',
              'msg' => $e->getMessage(),
              'code' => $e->getCode(),
              'alertClass' => 'danger'
            );
            $SessObj->set_flashdata('notification', $data);
            $UrlObj->redirect('?page=categories');
        }
    }

    private function delete($id = null)
    {
        $UrlObj = $this->load->helper('url');
        $SessObj = $this->load->helper('session');
        try {
            if (!empty($id)) {
                $PwModel = $this->load->model('password');
                $del = $PwModel->delete($id);
                if ($del) {
                    $data = array(
                      'file' => '/view/modals/notification.php',
                      'title' => 'Sikeres törlés!',
                      'msg' => 'Sikeresen törölted a hozzáférést!',
                      'alertClass' => 'success'
                    );
                    $SessObj->set_flashdata('notification', $data);
                    $UrlObj->redirect('?page=categories');
                }
            } else {
                throw new Exception("A törölni kívánt hozzáférés nem található!", 1);
            }
        } catch (Exception $e) {
            $data = array(
              'file' => '/view/modals/notification.php',
              'title' => 'Hiba a hozzáférés törlése közben!',
              'msg' => $e->getMessage(),
              'code' => $e->getCode(),
              'alertClass' => 'danger'
            );
            $SessObj->set_flashdata('notification', $data);
            $UrlObj->redirect('?page=categories');
        }
    }
}
