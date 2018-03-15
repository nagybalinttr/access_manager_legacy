<?php
$error = null;
foreach ($_POST as $key => $value) {
    if (empty($value)) {
        $error[$key] = false;
    }
}
// Check document root and project folder exists
if (!empty($_POST['apacheDocumentRoot']) && isset($_POST['projectFolder'])) {
    $folder = $_POST['apacheDocumentRoot'];
    if (!file_exists($folder)) {
        $error['apacheDocumentRoot'] = false;
    } else {
        $folder .= $_POST['projectFolder'];
        if (!file_exists($folder)) {
            $error['projectFolder'] = false;
        }
    }
}

if ($error['apacheDocumentRoot'] === false || $error['projectFolder'] === false) {
    setcookie('errors', json_encode($error), time() + (86400 * 30), "/");
    header('Location: '.redirect());
} else {
    //check database data
    if ($error['host'] === false || $error['port'] === false || $error['database'] === false || $error['mysqlusername'] === false || $error['mysqlpassword'] === false) {
        $msg = 'Az adatbázishoz való csatlakozáshoz adjon meg minden adatot.';
        setcookie('errors', json_encode(setAllDbError($msg)), time() + (86400 * 30), "/");
        header('Location: '.redirect());
    } else {
        $db = $_POST['database'];
        $host = $_POST['host'];
        $port = $_POST['port'];
        $username = $_POST['mysqlusername'];
        $password = $_POST['mysqlpassword'];
        $connection = null;
        //check database connection
        try {
            $connection = new PDO("mysql:dbname=$db;host=$host;port=$port;", $username, $password);
        } catch (Exception $e) {
            setcookie('errors', json_encode(setAllDbError()), time() + (86400 * 30), "/");
            header('Location: '.redirect());
        }
        //write config file and db
        $sql = 'SELECT * FROM users';
        $query = $connection->prepare(file_get_contents('sample.sql'));
        $result = $query->execute();
        if ($result) {
            $siteRoot = $_POST['apacheDocumentRoot'];
            $projectFolder = $_POST['projectFolder'];
            writeConfigFile($siteRoot, $projectFolder, $host, $db, $port, $username, $password);
            header('Location: '.redirect());
        } else {
          $msg = 'Hiba lépett fel az adatbázis írása közben.<br />A program telepítését végezze el manuális a telepítési útmutató segítségével.';
          setcookie('errors', json_encode(setAllDbError($msg)), time() + (86400 * 30), "/");
          header('Location: '.redirect());
        }
    }
}

function setAllDbError($msg)
{
    $error['msg'] = $msg ? $msg : false;
    $error['host'] = false;
    $error['port'] = false;
    $error['database'] = false;
    $error['mysqlusername'] = false;
    $error['mysqlpassword'] = false;
    return $error;
}

function redirect()
{
    $rdbckArr = explode('/', ($_SERVER['HTTP_HOST'].$_SERVER['REQUEST_URI']));
    $rdbck = isset($_SERVER['HTTPS']) ? "https://" : "http://";
    for ($i = 0; $i < count($rdbckArr)-1; $i++) {
        $rdbck .= $rdbckArr[$i] . "/";
    }
    return $rdbck;
}

function writeConfigFile($siteRoot, $projectFolder, $host, $db, $port, $username, $password)
{
    $expArr = array(
      'default' => array(
        'site_root' => $siteRoot, //apache document root
        'site_subdir' => $projectFolder, //projektet tartalmazo mappa
        'default_page' => 'homepage', //alapertelmezett oldal
        'sessionlifetime' => 7200, //masodpercben megadva
        'notificationTime' => 600 //masodpercben megadva
      )
    );

    $writeFilePath = '../application/config/default.php';
    $writeCode = '$config = ' . var_export($expArr, true) . ';';
    file_put_contents($writeFilePath, $writeCode, FILE_APPEND);

    $dbconfig = array(
      'database' => array(
        'host' => $host,
        'db' => $db,
        'port' => $port,
        'username' => $username,
        'password' => $password,
        'charset' => 'utf8'
      )
    );

    $writeFilePath = '../application/config/database.php';
    $writeCode = '$config = ' . var_export($dbconfig, true) . ';';
    file_put_contents($writeFilePath, $writeCode, FILE_APPEND);
}
