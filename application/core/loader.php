<?php
if (!defined('RESTRICTED')) {
    exit('No direct script access allowed!');
}

class Loader
{
    public function __construct()
    {
    }

    public function config($fileName = null)
    {
        if ($fileName) {
            $path = SITE_ROOT.'config/'.strtolower($fileName).'.php';
            if (file_exists($path)) {
                include($path);
                return $config[$fileName];
            } else {
                die("Loader::config -> File ' . $file . ' containing class ' . $className . ' not found.");
            }
        }
        die('Loader::config -> Hiányzó paraméter');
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
                die("Loader::helper -> File ' . $file . ' containing class ' . $className . ' not found.");
            }
        }
        die('Loader::helper -> hiányzó paraméter');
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
                die("Loader::model -> File ' . $file . ' containing class ' . $className . ' not found.");
            }
        }
        die('Loader::model -> Hiányzó paraméter');
    }

    public function append_modal($fileName = null)
    {
        if ($fileName) {
            $path = SITE_ROOT.'view/modals/'.strtolower($fileName).'.php';
            if (file_exists($path)) {
                self::sessionStatusChecker();
                $_SESSION['template']['modal'][] = $path;
                return null;
            } else {
                die("Loader::append_modal -> A megadott modal nem létezik. (".$path.")");
            }
        }
        die('Loader::append_modal -> Hiányzó paraméter');
    }

    public function append_js($fileName = null)
    {
        if ($fileName) {
            self::sessionStatusChecker();
            $_SESSION['template']['js'][] = 'assets/js/'.$fileName;
            return null;
        }
        die('Loader::append_js -> Hiányzó paraméter');
    }

    public function view($viewFile = null, $templateDatas = null, $data = null)
    {
        $page = isset($_GET['page']) && $_GET['page'] ? $_GET['page'] : 'homepage';
        require(SITE_ROOT . 'library/template.php');
        $temp = new Template();
        $temp->open($templateDatas);
        $temp->navigation($page);

        if (empty($viewFile)) {
            die("Loader::view -> Nincs megadott view file");
        } else {
            if ($viewFile) {
                $file = SITE_ROOT.'view/'.strtolower($viewFile).'.php';
                if (file_exists($file)) {
                    require_once($file);
                } else {
                    echo "<div style='padding: 50px;'>Loader::view -> File '$file' not found.</div>";
                    die();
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
        include(SITE_ROOT . 'view/modals/renewsession.php');

        echo "<!-- js -->";
        if (!empty($_SESSION['template']['js'])) {
            foreach ($_SESSION['template']['js'] as $js) {
                echo "<script src='".$js."'></script>";
            }
        }
        unset($_SESSION['template']);
        $temp->close();
    }
	
	private function sessionStatusChecker()
	{
		if(session_id()=='') session_start();
	}
}
