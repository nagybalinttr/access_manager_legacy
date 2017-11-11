<?php
/**
 * Nagy Balint
 * 2017. 08. 21.
 */
 if (!defined('RESTRICTED')) {
     exit('No direct script access allowed!');
 }
class Url_Helper
{
    public function __construct()
    {
    }

    public function current_url()
    {
        $url = isset($_SERVER['HTTPS']) && $_SERVER['HTTPS'] != 'off' ? 'https' : 'http';
        $url .= '://' . $_SERVER['SERVER_NAME'] . $_SERVER['REQUEST_URI'];
        return $url;
    }

    public function base_url($string = null)
    {
        include(SITE_ROOT . 'config/default.php');
        $url = isset($_SERVER['HTTPS']) && $_SERVER['HTTPS'] != 'off' ? 'https' : 'http';
        $url .= '://' . $_SERVER['SERVER_NAME'] . '/' . $config['default']['site_subdir'] . ($string != null ? '/' : '') . $string;
        return $url;
    }

    public function redirect($url = null)
    {
        Header('Location: ' . self::base_url($url));
        return true;
    }
}
