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
              $fields[] = base64_encode(htmlentities($d['name']));
              $values[] = base64_encode(serialize(array('type' => htmlentities($d['type']), 'value' => htmlentities($d['value']))));
          }
          $values = array_reverse($values);

          $serializedFields = base64_encode(serialize($fields));
          $serializedValues = base64_encode(serialize($values));

          unset($fields);
          unset($values);

          $exData = array(
            'cid' => $cid,
            'title' => htmlentities($data['title']),
            'fields' => $serializedFields,
            'value' => $serializedValues,
            'comment' => htmlentities($data['comment'])
          );

          $DbObj = $this->load->helper('db');
          $query = $DbObj->insert('passwords', $exData);

          return $query;
        } else {
          throw new Exception("Hiányzó bemeneti adat!", 613);
          return false;
        }
    }

    public function modify()
    {

    }

    public function read($categories = null)
    {
        $DbObj = $this->load->helper('db');
        $catLength = count($categories);
        for ($i=0; $i < $catLength; $i++) {
            $passwords = $DbObj->findMore('passwords', array('cid' => $categories[$i]['id']));
            $decoded = array();

            if ($passwords) {
                foreach ($passwords as $password) {
                    $values = array();
                    $fieldsName = unserialize(base64_decode($password['fields']));
                    $fieldsValue = array_reverse(unserialize(base64_decode($password['value'])));

                    for ($j = 0; $j < count($fieldsName); $j++) {
                        $values[] = array(
                            'name' => html_entity_decode(base64_decode($fieldsName[$j])),
                            'type' => html_entity_decode(unserialize(base64_decode($fieldsValue[$j]))['type']),
                            'value' => html_entity_decode(unserialize(base64_decode($fieldsValue[$j]))['value'])
                        );
                    }

                    $decoded[] = array(
                        'id' => $password['id'],
                        'title' => html_entity_decode($password['title']),
                        'values' => $values,
                        'comment' => html_entity_decode($password['comment'])
                    );
                }
            }

            $categories[$i]['SavedDatas'] = $decoded;
        }
        return $categories;
    }
}
