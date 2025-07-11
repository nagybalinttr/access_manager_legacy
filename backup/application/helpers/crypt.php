<?php
if (!defined('RESTRICTED')) {
    exit('No direct script access allowed!');
}

const SECRETKEY = 'bcb04b7e103a0cd8b54763051cef08bc55abe029fdebae5e1d417e2ffb2a00a3';

class Crypt_Helper extends Core
{
    public function __construct()
    {
        parent::__construct();
    }

    public function userPasswordCrypt($RawPW = null, $un = null)
    {
        if ($RawPW && $un) {
            return hash_hmac('sha512', $RawPW, $un);
        }
        die("Crypt_Helper::userPasswordCrypt => Nincs bemeneti ertek");
    }

    public function Crypt($string = null)
    {
        if ($string) {
            $key = pack('H*', SECRETKEY); //binaris sztring letrehozsa
            $key_size =  strlen($key);
            $iv_size = mcrypt_get_iv_size(MCRYPT_RIJNDAEL_128, MCRYPT_MODE_CBC);
            $iv = mcrypt_create_iv($iv_size, MCRYPT_RAND);

            $ciphertext = mcrypt_encrypt(MCRYPT_RIJNDAEL_128, $key, $string, MCRYPT_MODE_CBC, $iv);
            $ciphertext = $iv . $ciphertext;
            $ciphertext_base64 = base64_encode($ciphertext);

            return $ciphertext_base64;
        }
        die("Crypt_Helper::fieldsCrypt => Nincs bemeneti ertek");
    }

    public function Decrypt($string = null)
    {
        if ($string) {
            $key = pack('H*', SECRETKEY);
            $iv_size = mcrypt_get_iv_size(MCRYPT_RIJNDAEL_128, MCRYPT_MODE_CBC);
            $iv = mcrypt_create_iv($iv_size, MCRYPT_RAND);

            $ciphertext_dec = base64_decode($string);
            $iv_dec = substr($ciphertext_dec, 0, $iv_size);
            $ciphertext_dec = substr($ciphertext_dec, $iv_size);
            $plaintext_dec = mcrypt_decrypt(MCRYPT_RIJNDAEL_128, $key, $ciphertext_dec, MCRYPT_MODE_CBC, $iv_dec);

            return $plaintext_dec;
        }
        die("Crypt_Helper::fieldsDecrypt => Nincs bemeneti ertek");
    }
}
