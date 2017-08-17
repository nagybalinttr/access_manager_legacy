<?php
if (!defined('RESTRICTED')) {
    exit('No direct script access allowed!');
}
class Loader
{
    public function test($string = 'asd')
    {
        if (empty($string)) {
            $string = 'ures';
        }
        return $string;
    }

    public function model($fileName = null)
    {
        if ($fileName) {
            $path = SERVER_ROOT.'models/'.strtolower($fileName).'.php';
            if (file_exists($path)) {
                include_once($path);
                $className = $fileName . '_Model';
                if (class_exists($className)) {
                    return new $className;
                }
            } else {
                die("File ' . $file . ' containing class ' . $className . ' not found.");
            }
        }
    }

    public function view($viewFile = null, $data = null, $templateDatas = null)
    {
        // template inicializalasa
        require(SERVER_ROOT . 'library/template.php');
        $temp = new Template();

        $temp->open($templateDatas);

        if (empty($viewFile)) {
            die('Nincs megadott view file');
        } else {
            if ($viewFile) {
                $file = SERVER_ROOT.'view/'.strtolower($viewFile).'.php';
                if (file_exists($file)) {
                    require_once($file);
                } else {
                    die("File '$file' not found.");
                }
            }
        }

        $temp->close();
    }
}
