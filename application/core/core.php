<?php
if (!defined('RESTRICTED')) {
    exit('No direct script access allowed!');
}
include_once(SERVER_ROOT . 'core/loader.php');
class Core extends Loader
{
    public function __construct()
    {
        $this->load = new Loader;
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
}
