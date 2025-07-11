<?php
  if (!defined('RESTRICTED')) {
      exit('No direct script access allowed!');
  }
?>
<div class="modal fade" id="login" tabindex="-1" role="dialog" aria-labelledby="login" aria-hidden="true">
  <div class="modal-dialog" role="document">
    <div class="modal-content">
      <div class="modal-header">
        <h3 class="modal-title text-center">Belépés</h3>
        <button type="button" class="login-modal close" data-dismiss="modal" aria-label="Close">
          <span aria-hidden="true">&times;</span>
        </button>
      </div>
      <div class="modal-body">
        <form action="?page=login" method="post">
          <div class="form-group">
            <label for="login_username">Felhasználó név</label>
            <input type="text" class="form-control" id="login_username" name="username" placeholder="Felhasználó név" required>
          </div>
          <div class="form-group">
            <label for="login_password">Jelszó</label>
            <input type="password" class="form-control" id="login_password" name="password" placeholder="Jelszó" required>
          </div>
          <div class="text-center align-middle">
            <button type="submit" class="btn btn-primary btn-dark text-center">Belépés</button>
          </div>
          <div class="text-center">
            <button href="#" class="btn btn-dark login-button" data-dismiss="modal" data-toggle="modal" data-target="#registration">Nincs még fiókom</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</div>
