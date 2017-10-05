<?php
if (!defined('RESTRICTED')) {
    exit('No direct script access allowed!');
}
include_once(SITE_ROOT . 'core/loader.php');
include_once(SITE_ROOT . 'helpers/globalhelper.php');
class Core extends Loader
{
    public function __construct()
    {
        $this->load = new Loader;
        //TODO load default config and helpers and etc.
        $this->global = new GlobalHelper;
    }
}
