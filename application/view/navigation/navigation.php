<?php
if (!defined('RESTRICTED')) {
    exit('No direct script access allowed!');
}
?>
<nav class="navbar-default dark-dark-green-background">
    <div class="navbar-header">
        <a href="#" class="navbar-brand">
          <i class="fa fa-tree" aria-hidden="true"></i>
        </a>
    </div>

    <div id="navbarCollapse" class="collapse navbar-collapse">
        <ul class="nav navbar-nav">
            <li class="active"><a href="?page=homepage">Kezdőlap</a></li>
            <li><a href="#">Profile</a></li>
            <li class="dropdown">
                <a data-toggle="dropdown" class="dropdown-toggle" href="#">Messages <b class="caret"></b></a>
                <ul class="dropdown-menu dark-green-background white">
                    <li><a href="#" class="white">Inbox</a></li>
                    <li><a href="#" class="white">Drafts</a></li>
                    <li><a href="#" class="white">Sent Items</a></li>
                    <li class="divider"></li>
                    <li><a href="#" class="white">Trash</a></li>
                </ul>
            </li>
        </ul>
        <ul class="nav navbar-nav navbar-right align-items-center">
            <li>
              <button href="#" class="btn btn-success login-button" data-toggle="modal" data-target="#login">
                Belépés
              </button>
            </li>
            <li>
              <button href="#" class="btn btn-success login-button" data-toggle="modal" data-target="#registration">
                Regisztrálok
              </button>
            </li>
        </ul>
    </div>
</nav>
