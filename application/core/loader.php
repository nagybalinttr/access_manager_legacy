<?php
if (!defined('RESTRICTED')) {
    exit('No direct script access allowed!');
}
class Loader
{
    public function config($fileName = null)
    {
        if ($fileName) {
            $path = SITE_ROOT.'config/'.strtolower($fileName).'.php';
            if (file_exists($path)) {
                include_once($path);
                return $config[$fileName];
            } else {
                die("File ' . $file . ' containing class ' . $className . ' not found.");
            }
        }
    }

    public function helper($fileName = null)
    {
        if ($fileName) {
            $path = SITE_ROOT.'helpers/'.strtolower($fileName).'.php';
            if (file_exists($path)) {
                include_once($path);
                $className = $fileName . '_Helper';
                if (class_exists($className)) {
                    return new $className;
                }
            } else {
                die("File ' . $file . ' containing class ' . $className . ' not found.");
            }
        }
    }

    public function model($fileName = null)
    {
        if ($fileName) {
            $path = SITE_ROOT.'models/'.strtolower($fileName).'.php';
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

    public function append_modal($fileName = null)
    {
        if ($fileName) {
            $path = SITE_ROOT.'view/modals/'.strtolower($fileName).'.php';
            if (file_exists($path)) {
                $_SESSION['template']['modal'][] = $path;
            } else {
                die("A megadott modal nem létezik. (".$path.")");
            }
        }
    }

    public function append_js($fileName = null)
    {
        if ($fileName) {
            $_SESSION['template']['js'][] = 'assets/js/'.$fileName;
        }
    }

    public function view($viewFile = null, $templateDatas = null, $data = null)
    {
        // template inicializalasa
        require(SITE_ROOT . 'library/template.php');
        $temp = new Template();
        $temp->open($templateDatas);
        $temp->navigation();

        if (empty($viewFile)) {
            die('Nincs megadott view file');
        } else {
            if ($viewFile) {
                $file = SITE_ROOT.'view/'.strtolower($viewFile).'.php';
                if (file_exists($file)) {
                    require_once($file);
                } else {
                    die("File '$file' not found.");
                }
            }
        }

        $temp->footer();
        echo "<!-- modals -->";
        if (!empty($_SESSION['template']['modal'])) {
            foreach ($_SESSION['template']['modal'] as $modal) {
                include($modal);
            }
        }
        echo "<!-- js -->";
        if (!empty($_SESSION['template']['js'])) {
            foreach ($_SESSION['template']['js'] as $js) {
              echo "<script src='".$js."'></script>";
            }
        }
        unset($_SESSION['template']);
        $temp->close();
    }
}
