<?php
if (!defined('RESTRICTED')) {
    exit('No direct script access allowed!');
}
class Password_Model extends Core
{
    public function __construct()
    {
        parent::__construct();
    }
    public function save($cid = null)
    {
        if ($cid) {
            $data = self::wrapData();
            $cryptData = self::crypt($data);

            $exData = array(
              'cid' => $cid,
              'title' => htmlentities($data['title'], ENT_QUOTES),
              'fields' => $cryptData['serializedFields'],
              'value' => $cryptData['serializedValues'],
              'comment' => htmlentities($data['comment'], ENT_QUOTES)
            );

            return $exData;
        } else {
            throw new Exception("Hiányzó bemeneti adat!", 613);
            return false;
        }
    }

    public function read($categories = null, $type = 'cid')
    {
        $DbObj = $this->load->helper('db');
        $catLength = count($categories);
        for ($i=0; $i < $catLength; $i++) {
            $passwords = $DbObj->findMore('passwords', array($type => $categories[$i]['id']));
            $decoded = array();

            if ($passwords) {
                foreach ($passwords as $password) {
                    $values = array();
                    $fieldsName = json_decode(base64_decode($password['fields']), true);
                    $fieldsValue = array_reverse(json_decode(base64_decode($password['value'])), true);

                    for ($j = 0; $j < count($fieldsName); $j++) {
                        $values[] = array(
                            'name' => html_entity_decode($fieldsName[$j], ENT_QUOTES),
                            'type' => html_entity_decode($fieldsValue[$j]->type, ENT_QUOTES),
                            'value' => html_entity_decode($fieldsValue[$j]->value, ENT_QUOTES)
                        );
                    }

                    $decoded[] = array(
                        'id' => $password['id'],
                        'title' => html_entity_decode($password['title'], ENT_QUOTES),
                        'values' => array_reverse($values),
                        'comment' => html_entity_decode($password['comment'], ENT_QUOTES)
                    );
                }
            }

            $categories[$i]['SavedDatas'] = $decoded;
        }

        return $categories;
    }

    public function modify($id = null)
    {
    }

    public function delete($id = null)
    {
        if ($id) {
            $DbObj = $this->load->helper('db');
            $query = $DbObj->delete('passwords', array('id' => $id));
            if ($query) {
                return true;
            } else {
                return false;
            }
        }
        return false;
    }

    private function wrapData()
    {
      $temp = array();
      $data = array();

      if (!empty($_POST['title'])) {
          $data['title'] = $_POST['title'];
      } else {
          $data['title'] = null;
      }

      if (isset($_POST) && !empty($_POST)) {
          $temp = array(
            'name' => $_POST['field_name'],
            'type' => $_POST['field_type'],
            'value' => $_POST['field_value']
          );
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

      return $data;
    }

    private function crypt($data = null)
    {
      $fields = array();
      $values = array();
      foreach ($data['values'] as $d) {
          $fields[] = htmlentities($d['name'], ENT_QUOTES);
          $values[] = array('type' => htmlentities($d['type'], ENT_QUOTES), 'value' => htmlentities($d['value'], ENT_QUOTES));
      }
      $values = array_reverse($values);

      $cryptData['serializedFields'] = base64_encode(json_encode($fields));
      $cryptData['serializedValues'] = base64_encode(json_encode($values));

      unset($fields);
      unset($values);

      return $cryptData;
    }
}
