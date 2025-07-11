<?php
define('RESTRICTED', 1);
include('application/config/default.php');
if (!isset($config['default'])) {
  header('Location: '.$_SERVER['REQUEST_URI'].'install');
}
$siteroot = $config['default']['site_root'] . $config['default']['site_subdir'] . ($config['default']['site_subdir'] != null ? '/' : null) . 'application/';
define('SITE_ROOT', $siteroot);
require_once(SITE_ROOT . 'core/' . 'router.php');
