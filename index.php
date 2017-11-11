<?php
define('RESTRICTED', 1);
include('application/config/default.php');
$siteroot = $config['default']['site_root'] . $config['default']['site_subdir'] . '/application/';
define('SITE_ROOT', $siteroot);
require_once(SITE_ROOT . 'core/' . 'router.php');
