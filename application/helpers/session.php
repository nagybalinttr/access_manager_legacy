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
    }

    public function set_flashdata($name = null, $value = null)
    {
        if ($name && $value) {
            if (!isset($_SESSION[$name]) && $name !== 'userdata' && $name !== 'template') {
/**
* A userdata és a template session kulcsok a dedikált kulcsok a keretszerndszerhez
*/
                $_SESSION[$name] = $value;
            } else {
                die('Ez a session név már foglalt ('.$name.')');
            }
        }
    }

    public function flashdata($name = null)
    {
        if ($name) {
            $value = $_SESSION[$name];
            return $value;
        }
        die('A $name megadása kötelező');
    }

    public function unset_flashdata($name = null)
    {
        if ($name) {
            unset($_SESSION[$name]);
            return true;
        }
        die('A $name megadása kötelező');
    }

    public function set_userdata($name = null, $value = null)
    {
        if ($name && $value) {
            if (empty($_SESSION['userdata'])) {
                $_SESSION['userdata'] = array(
                  $name => $value
                );
                return true;
            } else {
                if (!array_key_exists($name, $_SESSION['userdata'])) {
                    $_SESSION['userdata'] = array_merge($_SESSION['userdata'], array($name => $value));
                    return true;
                } else {
                    die('A megadott $name foglalt('.$name.')');
                }
            }
        }
        die('Hibás bemenet: $name = '.$name.' $value='.$value);
    }

    public function get_userdata($name = null)
    {
        if (isset($_SESSION['userdata']) && $name && array_key_exists($name, $_SESSION['userdata'])) {
            return $_SESSION['userdata'][$name];
        } elseif (isset($_SESSION['userdata']) && !$name) {
            return $_SESSION['userdata'];
        } else {
            die('Hibás bemenet: $name='.$name);
        }
    }

    public function unset_userdata($name = null)
    {
        if ($_SESSION['userdata'] && $name) {
            $temp = $_SESSION['userdata'];
            unset($temp[$name]);
            $_SESSION['userdata'] = $temp;
        }
        die('A $name megadása kötelező');
    }
}
