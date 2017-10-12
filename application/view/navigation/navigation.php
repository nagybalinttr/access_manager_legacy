<?php
if (!defined('RESTRICTED')) {
    exit('No direct script access allowed!');
}
?>
<nav class="navbar-default dark-dark-green-background">
    <div class="navbar-header">
        <a class="navbar-brand">
          <i class="fa fa-lock" aria-hidden="true"></i>
        </a>
    </div>

    <div id="navbarCollapse" class="collapse navbar-collapse">
        <ul class="nav navbar-nav">
            <?php
              if ($loggedin) {
                echo '<li class="'. ($page == "profile" ? "active" : null) .'"><a href="?page=profile"><i class="fa fa-user-circle-o fa-lg" aria-hidden="true"></i>&nbsp;Profil</a></li>' . "\n";
                echo '<li class="'. ($page == "categories" ? "active" : null) .'"><a href="?page=categories"><i class="fa fa-tags fa-lg" aria-hidden="true"></i>&nbsp;Kategóriák</a></li>' . "\n";
              } else {
                echo '<li class="'. ($page == "homepage" ? "active" : null) .'"><a href="?page=homepage">Kezdőlap</a></li>' . "\n";
                echo '<li class="'. ($page == "#" ? "active" : null) .'"><a href="?page=homepage#fist">Valami</a></li>' . "\n";
                echo '<li class="'. ($page == "#" ? "active" : null) .'"><a href="?page=homepage#second">Valami2</a></li>' . "\n";
                echo '<li class="'. ($page == "#" ? "active" : null) .'"><a href="?page=homepage#third">Valami3</a></li>' . "\n";
              }
            ?>
        </ul>
        <ul class="nav navbar-nav navbar-right align-items-center">
            <?php
              if ($loggedin) {
                  echo '<li><a href="?page=logout" class="white"><i class="fa fa-power-off fa-lg" aria-hidden="true"></i>&nbsp;Kilépés</a></li>';
              } else {
                echo '<li><button href="#" class="btn btn-success login-button" data-toggle="modal" data-target="#login">Belépés</button></li>' . "\n";
                echo '<li><button href="#" class="btn btn-success login-button" data-toggle="modal" data-target="#registration">Regisztrálok</button></li>' . "\n";
              }
            ?>
        </ul>
    </div>
</nav>
