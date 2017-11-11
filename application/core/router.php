<?php
if (!defined('RESTRICTED')) {
    exit('No direct script access allowed!');
}
include_once(SITE_ROOT . 'core/core.php');
$request = $_SERVER['QUERY_STRING'];
$params = explode('&', $request);
$page = explode('=', array_shift($params))[1];
$vars = array();

foreach ($params as $p) {
    list($variable, $value) = split('=', $p);
    $vars[$variable] = $value;
}

if (empty($page)) {
    $page = $config['default']['default_page'];
}

//TODO handling missing load page param

//controller file path and loading if isset this file
$target = SITE_ROOT . 'controllers/'.$page.'.php';

if (file_exists($target)) {
    require($target);
    $class = ucfirst($page) . '_Controller';
    if (class_exists($class)) {
        $controller = new $class;
    } else {
        die('class does not exists!');
        //TODO make error page
    }
} else {
    die('page does not exist!');
    //TODO make error page
}

$controller->index($vars);
