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
            $method = $_GET['method'];
            if (!empty($_GET['method'])) {
                switch ($_GET['method']) {
                  case 'add': self::add($_GET['cid']); break;
                  case 'savenewpassword': self::savenewpassword(); break;
                  case 'modify': self::modify($_GET['pwid']); break;
                  case 'delete': self::delete($_GET['pwid']); break;

                  default:
                    throw new Exception("Valamilyen hiba", 501);
                  break;
                }
            } else {
                throw new Exception("Valamilyen hiba", 501);
            }
        } catch (Exception $e) {
            //TODO Exception lekezelése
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
                    'js' => array('assets/js/dinamicform.js')
                );

                $data = array('cid' => $cid);

                $this->load->view('password', $TemplateData, $data);
            } else {
                throw new Exception("Error Processing Request", 601);
            }
        } catch (Exception $e) {
            //TODO Exception lekezelése
        }
    }

    private function savenewpassword()
    {
        $UrlObj = $this->load->helper('url');
        try {
          if ($_GET['cid']) {
            $cid = $_GET['cid'];
            $temp = array();
            $data = array();
            if (isset($_POST) && !empty($_POST)) {
                $temp = array(
                  'name' => $_POST['field_name'],
                  'type' => $_POST['field_type'],
                  'value' => $_POST['field_value']
                );
            }

            if (!empty($_POST['title'])) {
              $data['title'] = $_POST['title'];
            } else {
              $data['title'] = null;
            }

            if (!empty($_POST['comment'])) {
              $data['comment'] = $_POST['comment'];
            } else {
              $data['comment'] = null;
            }

            for ($i=0; $i < count($temp['name']); $i++) {
              $data['values'][] = array(
                'name' => $temp['name'][$i],
                'type' => $temp['type'][$i],
                'value' => $temp['value'][$i]
              );
            }

            unset($temp);

            $fields = array();
            $values = array();
            foreach ($data['values'] as $d) {
              $fields[] = base64_encode($d['name']);
              $values[] = base64_encode(serialize(array('type' => $d['type'], 'value' => $d['value'])));
            }
            $values = array_reverse($values);

            $serializedFields = base64_encode(serialize($fields));
            $serializedValues = base64_encode(serialize($values));

            unset($fields);
            unset($values);

            $exData = array(
              'cid' => $cid,
              'title' => $data['title'],
              'fields' => $serializedFields,
              'value' => $serializedValues,
              'comment' => $data['comment']
            );

            $DbObj = $this->load->helper('db');
            $query = $DbObj->insert('passwords', $exData);
            if ($query) {
              $UrlObj->redirect('?page=categories');
            } else {
              throw new Exception("Hiba az adatok mentése közben!", 612);
            }
          } else {
            throw new Exception("Hiányzó adat!", 611);
          }
        } catch (Exception $e) {
          //TODO elkapni az Exception-t s összerakni a hiba oldalt.
        }
    }

    private function modify($pwid = null)
    {
        try {
            if ($pwid) {
            } else {
                throw new Exception("Error Processing Request", 701);
            }
        } catch (Exception $e) {
            //TODO Exception lekezelése
        }
    }

    private function delete($pwid = null)
    {
        try {
            if ($pwid) {
            } else {
                throw new Exception("Error Processing Request", 801);
            }
        } catch (Exception $e) {
            //TODO Exception lekezelése
        }
    }
}
