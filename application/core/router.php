<?php
if (!defined('RESTRICTED')) {
    exit('No direct script access allowed!');
}
include_once(SITE_ROOT . 'core/core.php');
$request = $_SERVER['QUERY_STRING'];
$params = explode('&', $request);
$page = $params != "" ? explode('=', array_shift($params)) : null;
$page = isset($page[1]) ? $page[1] : null;
$vars = array();

foreach ($params as $p) {
    list($variable, $value) = split('=', $p);
    $vars[$variable] = $value;
}

if (empty($page)) {
    $page = $config['default']['default_page'];
}

$target = SITE_ROOT . 'controllers/'.$page.'.php';

if (file_exists($target)) {
    require($target);
    $class = ucfirst($page) . '_Controller';
    if (class_exists($class)) {
        $controller = new $class;
    } else {
        require(SITE_ROOT . 'controllers/error.php');
        $controller = new Error_Controller();
    }
} else {
  require(SITE_ROOT . 'controllers/error.php');
  $controller = new Error_Controller();
}

$controller->index($vars);
