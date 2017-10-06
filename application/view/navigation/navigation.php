<?php
if (!defined('RESTRICTED')) {
    exit('No direct script access allowed!');
}
?>
<nav class="navbar-default dark-dark-green-background">
    <div class="navbar-header">
        <a href="/szakdolgozat" class="navbar-brand">
          <i class="fa fa-tree" aria-hidden="true"></i>
        </a>
    </div>

    <div id="navbarCollapse" class="collapse navbar-collapse">
        <ul class="nav navbar-nav">
            <li class="active"><a href="?page=homepage">Kezdőlap</a></li>
            <li><a href="?page=design">Design</a></li>
            <li class="dropdown">
                <a data-toggle="dropdown" class="dropdown-toggle" href="#">Lenyíló <b class="caret"></b></a>
                <ul class="dropdown-menu dark-green-background white">
                    <li><a href="?page=tree" class="white">Fa</a></li>
                    <li><a href="?page=default" class="white">Default</a></li>
                    <li><a href="#" class="white">Sent Items</a></li>
                    <li class="divider"></li>
                    <li><a href="#" class="white">Trash</a></li>
                </ul>
            </li>
        </ul>
        <ul class="nav navbar-nav navbar-right align-items-center">
            <?php
              if ($loggedin) {
                  echo '<li><a href="?page=logout" class="white">Kilépés</a></li>';
              } else {
                echo '<li><button href="#" class="btn btn-success login-button" data-toggle="modal" data-target="#login">Belépés</button></li>' . "\n";
                echo '<li><button href="#" class="btn btn-success login-button" data-toggle="modal" data-target="#registration">Regisztrálok</button></li>' . "\n";
              }
            ?>
        </ul>
    </div>
</nav>
