<?php
if (!defined('RESTRICTED')) {
    exit('No direct script access allowed!');
}
class Categories_Model extends Core
{
    public function __construct()
    {
        parent::__construct();
    }

    public function get()
    {
        $SessObj = $this->load->helper('session');
        $DbObj = $this->load->helper('db');

        $uid = $this->global->getUID();
        $count = $DbObj->count('categories', array('uid' => $uid));
        if ($count > 0) {
            $categories = $DbObj->findMore('categories', array('uid' => $uid));

            if ($categories) {
                return $categories;
            } else {
                throw new Exception("Hiba a kategóriák betöltése közben", 1);
                return false;
            }
        } else {
            throw new Exception("Még nincs tárolt kategóriád", 1);
            return false;
        }
    }

    public function save($catName = null)
    {
        if ($catName) {
            $SessObj = $this->load->helper('session');
            $DbObj = $this->load->helper('db');
            $uid = $this->global->getUID();

            $TextObj = $this->load->helper('text');
            $slug = $TextObj->slug($catName);

            $data = array(
              'uid' => $uid,
              'name' => $catName,
              'slug' => $slug
            );

            $insert = $DbObj->insert('categories', $data);

            return $insert;
        } else {
            throw new Exception("Hiba a mentés közben", 103);
        }
    }

    public function modify($cid = null, $catName = null)
    {
        if ($cid && $catName) {
            $DbObj = $this->load->helper('db');
            $issetCatName = $DbObj->findOne('categories', 'name', $catName);
            if (!$issetCatName) {
                $where = array('id' => $cid);
                $data = array('name' => $catName);
                $query = $DbObj->modify('categories', $where, $data);
                return $query;
            } else {
                throw new Exception("A megadott kategória név már foglalt!", 403);
            }
        } else {
            throw new Exception("Nem adtál meg kategória nevet.", 402);
        }
    }
}
