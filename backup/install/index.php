<?php
  define('RESTRICTED', 1);
  $absDir = __DIR__;
  $arrDir = explode('/', $_SERVER['REQUEST_URI']);
?>
<html>
<head>
  <title>Installer</title>
  <meta charset="utf-8" />
  <link rel="icon" href="../assets/img/favicon.png" type="image/x-icon" />

  <link rel="stylesheet" type="text/css" href="../assets/css/bootstrap.min.css"  />

  <link rel="stylesheet" type="text/css" href="../assets/css/font-awesome.css"  />
  <link rel="stylesheet" type="text/css" href="../assets/css/font-awesome.min.css" />
  <link href="../assets/css/bootstrap-toggle.min.css" rel="stylesheet">

  <script src="../assets/js/jquery-3.2.1.min.js"></script>
  <script src="../assets/js/bootstrap.min.js"></script>
  <script src="../assets/js/tether.min.js"></script>
  <script src="../assets/js/bootstrap-toggle.min.js"></script>
</head>
<body>
  <?php
    include('../application/config/default.php');
    if (!isset($config['default'])) {
      echo '<div style="padding: 10px 20px;">';
        include('installer.php');
      echo '</div>';
    } else {
      echo '<h2 class="text-center">A projekt telepítve van!</h2>';
      echo '<br>';
      echo '<h3 class="text-center">Felhasználó név: sirius <br />Jelszó: Start123</h3>';
      echo '
      <div class="row">
        <div class="col-xs-12" style="margin: 0 auto;">
          <a href="/'.$arrDir[(count($arrDir)-3)].'" class="btn btn-success">Megnyitom</a>
        </div>
      </div>';
    }
  ?>
</body>
</html>
