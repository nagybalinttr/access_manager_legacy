<?php
/**
 * Nagy Balint
 * 2017. 10. 04.
 */
 if (!defined('RESTRICTED')) {
     exit('No direct script access allowed!');
 }
class Session_Helper
{
    public function __construct()
    {
        session_start();
    }

    public function set_flashdata($name = null, $value = null)
    {
        if ($name && $value) {
            /**
            * A userdata és a template session kulcsok a dedikált kulcsok a keretszerndszerhez
            */
            if (!isset($_SESSION[$name]) && $name !== 'userdata' && $name !== 'template') {
                $_SESSION[$name] = $value;
                return true;
            } else {
                die('Session_Helper::set_flashdata -> Ez a session index már foglalt ('.$name.')');
            }
        }
    }

    public function flashdata($name = null)
    {
        if ($name) {
            $value = $_SESSION[$name];
            return $value;
        }
        die('Session_Helper::flashdata -> A $name megadása kötelező');
    }

    public function unset_flashdata($name = null)
    {
        if ($name) {
            unset($_SESSION[$name]);
            return true;
        }
        die('Session_Helper::unset_flashdata -> A $name megadása kötelező');
    }

    public function set_userdata($name = null, $value = null)
    {
        if ($name && $value) {
            if (empty($_SESSION['userdata'])) {
                $_SESSION['userdata']['session_start'] = time();
                $_SESSION['userdata'] = array(
                  $name => $value
                );
                return true;
            } else {
                $_SESSION['userdata']['session_start'] = time();
                if (!array_key_exists($name, $_SESSION['userdata'])) {
                    $_SESSION['userdata'] = array_merge($_SESSION['userdata'], array($name => $value));
                    return true;
                } else {
                    $_SESSION['userdata'][$name] = $value;
                    return true;
                }
            }
        }
        die('Session_Helper::set_userdata -> Hibás bemenet: $name = '.$name.' $value='.$value);
    }

    public function get_userdata($name = null)
    {
        if ($name && isset($_SESSION['userdata'][$name])) {
            return $_SESSION['userdata'][$name];
        } elseif (isset($_SESSION['userdata']) && !$name) {
            return $_SESSION['userdata'];
        } elseif (!isset($_SESSION['userdata'])) {
            return false;
        } else {
            die('Session_Helper::get_userdata -> Hibás bemenet: $name='.$name);
        }
    }

    public function unset_userdata($name = null)
    {
        if ($_SESSION['userdata'] && $name) {
            unset($_SESSION['userdata'][$name]);
            return true;
        }
        die('Session_Helper::unset_userdata -> A $name megadása kötelező');
    }

    public function destroy_all_userdata()
    {
        unset($_SESSION['userdata']);
        return true;
    }
}
