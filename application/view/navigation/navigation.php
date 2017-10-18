<?php
if (!defined('RESTRICTED')) {
    exit('No direct script access allowed!');
}
?>
<nav class="navbar-default dark-dark-green-background hidden-sm-down">
    <ul class="">
        <?php
          echo '<li><i class="fa fa-lock fa-2x" aria-hidden="true"></i></li>' . "\n";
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
    <ul class="" style="float: right;">
        <?php
          if ($loggedin) {
              echo '<li><a href="?page=logout" class="white"><i class="fa fa-power-off fa-lg" aria-hidden="true"></i>&nbsp;Kilépés</a></li>';
          } else {
            echo '<li><button href="#" class="btn btn-success login-button" data-toggle="modal" data-target="#login">Belépés</button></li>' . "\n";
            echo '<li><button href="#" class="btn btn-success login-button" data-toggle="modal" data-target="#registration">Regisztrálok</button></li>' . "\n";
          }
        ?>
    </ul>
</nav>

<nav class="navbar-mobile dark-dark-green-background hidden-md-up">

  <button class="navbar-toggler" type="button" data-toggle="collapse" data-target="#mobileMenu" aria-controls="mobileMenu" aria-expanded="false">
        <i class="fa fa-bars fa-2x" aria-hidden="true"></i>
  </button>
</nav>
<div class="collapse mobileMenu" id="mobileMenu">
  <ul class="">
      <?php
        if ($loggedin) {
          echo '<li class="'. ($page == "profile" ? "active" : null) .'"><a class="btn btn-success login-button" href="?page=profile"><i class="fa fa-user-circle-o fa-lg" aria-hidden="true"></i>&nbsp;Profil</a></li>' . "\n";
          echo '<li class="'. ($page == "categories" ? "active" : null) .'"><a class="btn btn-success login-button" href="?page=categories"><i class="fa fa-tags fa-lg" aria-hidden="true"></i>&nbsp;Kategóriák</a></li>' . "\n";
          echo '<li><a href="?page=logout" class="btn btn-success login-button"><i class="fa fa-power-off fa-lg" aria-hidden="true"></i>&nbsp;Kilépés</a></li>';
        } else {
          echo '<li><button href="#" class="btn btn-success login-button" data-toggle="modal" data-target="#login">Belépés</button></li>' . "\n";
          echo '<li><button href="#" class="btn btn-success login-button" data-toggle="modal" data-target="#registration">Regisztrálok</button></li>' . "\n";
          echo '<li class="'. ($page == "homepage" ? "active" : null) .'"><a class="btn btn-success login-button" href="?page=homepage">Kezdőlap</a></li>' . "\n";
          echo '<li class="'. ($page == "#" ? "active" : null) .'"><a class="btn btn-success login-button" href="?page=homepage#fist">Valami</a></li>' . "\n";
          echo '<li class="'. ($page == "#" ? "active" : null) .'"><a class="btn btn-success login-button" href="?page=homepage#second">Valami2</a></li>' . "\n";
          echo '<li class="'. ($page == "#" ? "active" : null) .'"><a class="btn btn-success login-button" href="?page=homepage#third">Valami3</a></li>' . "\n";
        }
      ?>
  </ul>
</div>
