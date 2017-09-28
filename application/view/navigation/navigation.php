<?php
if (!defined('RESTRICTED')) {
    exit('No direct script access allowed!');
}
?>
<nav class="navbar navbar-default">
  <div class="navbar-header">
    <button type="button" data-target="#navbarCollapse" data-toggle="collapse" class="navbar-toggle">
      <span class="sr-only">Toggle navigation</span>
      <span class="icon-bar"></span>
      <span class="icon-bar"></span>
      <span class="icon-bar"></span>
    </button>
    <a href="#" class="navbar-brand">Brand</a>
  </div>

  <div id="navbarCollapse" class="collapse navbar-collapse">
    <ul class="nav navbar-nav">
      <li class="active"><a href="#">Home</a></li>
      <li><a href="#">Profile</a></li>
      <li class="dropdown">
        <a data-toggle="dropdown" class="dropdown-toggle" href="#">Messages <b class="caret"></b></a>
        <ul class="dropdown-menu">
          <li><a href="#">Inbox</a></li>
          <li><a href="#">Drafts</a></li>
          <li><a href="#">Sent Items</a></li>
          <li class="divider"></li>
          <li><a href="#">Trash</a></li>
        </ul>
      </li>
    </ul>
    <ul class="nav navbar-nav navbar-right">
      <li><a href="#">Login</a></li>
    </ul>
  </div>
</nav>
