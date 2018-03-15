<?php
if (!defined('RESTRICTED')) {
    exit('No direct script access allowed!');
}
class Profile_Controller extends Core
{
    public function __construct()
    {
        parent::__construct();
        $this->global->checkLoggedIn();
    }
    public function index($vars)
    {
        /**
        * $TemplateData = array(
        *    'title' => 'Kezdőlap',
        *    'js' => array('path/file1', 'path/file2'),
        *    'css' => array('path/file1', 'path/file2')
        * );
        */
        $method = isset($vars['method']) ? $vars['method'] : null;

        switch ($method) {
          case 'personaldata': self::personaldata(); break;
          case 'newpassword': self::newpassword(); break;
          default: self::info(); break;
        }
    }

    protected function info()
    {
        $TemplateData = array(
          'title' => 'Profil'
          //'js' => array('asd.js', 'asd2.js'),
          //'css' => array('asd.css', 'asd2.css')
      );
        $DbObj = $this->load->helper('db');
        $uid = $this->global->getUID();

        $personaldata = $DbObj->findOne('users', 'id', $uid);

        $data = array(
        'personaldata' => $personaldata[0],
        'url' => $this->load->helper('url'),
        'session' => $this->load->helper('session')
      );

        $this->load->view('profile', $TemplateData, $data);
    }

    protected function personaldata()
    {
        $UrlObj = $this->load->helper('url');
        $SessObj = $this->load->helper('session');
        try {
            $DbObj = $this->load->helper('db');
            $uid = $this->global->getUID();
            $email_is_valid = false;

            $s_data = $DbObj->findOne('users', 'id', $uid);

            $s_f_name = html_entity_decode($s_data[0]['firstname']);
            $s_l_name = html_entity_decode($s_data[0]['lastname']);
            $s_email = html_entity_decode($s_data[0]['email']);

            $c_f_name = !empty($_POST['firstname']) ? html_entity_decode($_POST['firstname']) : null;
            $c_l_name = !empty($_POST['lastname']) ? html_entity_decode($_POST['lastname']) : null;
            $c_email = !empty($_POST['email']) ? html_entity_decode($_POST['email']) : null;

            $data = null;

            if ($c_f_name && $c_f_name != $s_f_name) {
                $data['firstname'] = htmlentities($c_f_name);
            }

            if ($c_l_name && $c_l_name != $s_l_name) {
                $data['lastname'] = htmlentities($c_l_name);
            }

            if ($c_email && $c_email != $s_email) {
                if (!filter_var($c_email, FILTER_VALIDATE_EMAIL) === false) {
                    $data['email'] = htmlentities($c_email);
                    $email_is_valid = true;
                } else {
                    throw new Exception("A megadott emailcím nem megfelelő", 313); //TODO
                }
            } else {
                $email_is_valid = true;
            }

            if ($data && $email_is_valid) {
                $query = $DbObj->modify('users', array('id' => $uid), $data);
                if ($query) {
                    $data = array(
              'file' => '/view/modals/notification.php',
              'title' => 'Sikeres mentés!',
              'msg' => 'Mentettük a megadott adatokat.',
              'alertClass' => 'success'
            );
                    $SessObj->set_flashdata('notification', $data);
                    $UrlObj->redirect('?page=profile');
                } else {
                    throw new Exception("Hiba az adatok mentése közben", 312); //TODO
                }
            } else {
                throw new Exception("Nem modosított semmilyen adatot.", 311); //TODO
            }
        } catch (Exception $e) {
            $data = array(
          'file' => '/view/modals/notification.php',
          'title' => 'Hiba lépett fel!',
          'msg' => $e->getMessage(),
          'code' => $e->getCode(),
          'alertClass' => 'danger'
        );
            $SessObj->set_flashdata('notification', $data);
            $UrlObj->redirect('?page=profile');
        }
    }

    protected function newpassword()
    {
        $UrlObj = $this->load->helper('url');
        $SessObj = $this->load->helper('session');
        try {
            $UserModel = $this->load->model('user');
            $CryptObj = $this->load->helper('crypt');
            $DbObj = $this->load->helper('db');
            $uid = $this->global->getUID();

            $s_data = $DbObj->findOne('users', 'id', $uid);
            $un = $s_data[0]['username'];
            $s_pw = $s_data[0]['password'];
            $c_cpw = !empty($_POST['currentPW']) ? $_POST['currentPW'] : null;
            $c_pw1 = !empty($_POST['newPW']) ? $_POST['newPW'] : null;
            $c_pw2 = !empty($_POST['newPW2']) ? $_POST['newPW2'] : null;

            if (!$c_cpw && !$c_pw1 && !$c_pw2) {
                throw new Exception("A módosításhoz minden mezőt ki kell tölteni!", 326);
            }

            $old_crypt_pw = $CryptObj->userPasswordCrypt($c_cpw, $un);
            $new_crypt_pw = $CryptObj->userPasswordCrypt($c_pw1, $un);

            if ($s_pw != $CryptObj->userPasswordCrypt($c_cpw, $un)) {
                throw new Exception("A megadott 'jelenlegi' jelszó nem érvényes", 325);
            }

            if ($c_pw1 != $c_pw2) {
                throw new Exception("A megadott új jelszavaknak egyeznie kell!", 324);
            }

            if (!$UserModel->CheckPW($c_pw1, $c_pw2)) {
                throw new Exception("A megadott új jelszavak nem megfelelőek!", 323);
            }

            if (($c_pw1 === $c_pw2) && ($old_crypt_pw === $new_crypt_pw)) {
                throw new Exception("Az új jelszó nem egyezhet meg a jelenlegi jelszóval!", 322);
            }

            $query = $DbObj->modify('users', array('id' => $uid), array('password' => $new_crypt_pw));
            if ($query) {
                $data = array(
            'file' => '/view/modals/notification.php',
            'title' => 'Sikeres mentés!',
            'msg' => 'Sikeresen beállított az új jelszavát.',
            'alertClass' => 'success'
          );
                $SessObj->set_flashdata('notification', $data);
                $UrlObj->redirect('?page=profile');
            } else {
                throw new Exception("Hiba lépett fel mentés közben!", 321);
            }
        } catch (Exception $e) {
            $data = array(
          'file' => '/view/modals/notification.php',
          'title' => 'Hiba a jelszó módosítása közben!',
          'msg' => $e->getMessage(),
          'code' => $e->getCode(),
          'alertClass' => 'danger'
        );
            $SessObj->set_flashdata('notification', $data);
            $UrlObj->redirect('?page=profile');
        }
    }
}
