<?php
if (!defined('RESTRICTED')) {
    exit('No direct script access allowed!');
}
$config['default'] = array(
  'site_root' => '/Applications/AMPPS/www/', //apache document root
  'site_subdir' => 'szakdolgozat', //projektet tartalmazo mappa
  'default_page' => 'homepage', //alapertelmezett oldal
  'sessionlifetime' => 7200, //masodpercben megadva
  'notificationTime' => 600 //masodpercben megadva
);
