<?php
if (!defined('RESTRICTED')) {
    exit('No direct script access allowed!');
}
$config['password'] = array(
  'string' => 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890_?+!%/()=#$&|@', //jelszo megengedett karakterei
  'lenght' => 15 //jelszo hossza
);
