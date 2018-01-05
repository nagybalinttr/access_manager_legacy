<?php
  if (!defined('RESTRICTED')) {
      exit('No direct script access allowed!');
  }
?>
<div class="modal fade" id="registration" tabindex="-1" role="dialog" aria-labelledby="registration" aria-hidden="true">
  <div class="modal-dialog" role="document">
    <div class="modal-content">
      <div class="modal-header">
        <h3 class="modal-title text-center">Regisztráció</h3>
        <button type="button" class="login-modal close" data-dismiss="modal" aria-label="Close">
          <span aria-hidden="true">&times;</span>
        </button>
      </div>
      <div class="modal-body">
        <form action="?page=registration" method="post">
          <div class="form-group">
            <label for="reg_username">Felhasználó név</label>
            <input type="text" class="form-control" id="reg_username" name="username" aria-describedby="usernameHelp" placeholder="Felhasználó név" required>
            <small id="usernameHelp" class="form-text text-muted">Minimum 5 maximum 15 karakter.</small>
          </div>
          <div class="form-group">
            <label for="reg_password">Jelszó</label>
            <input type="password" class="form-control" id="reg_password" name="password" aria-describedby="passwordHelp" placeholder="Jelszó" required>
            <small id="passwordHelp" class="form-text text-muted">Minimum 8 maximum 12 karakter.</small>
          </div>
          <div class="form-group">
            <label for="reg_password2">Jelszó megerősítése</label>
            <input type="password" class="form-control" id="reg_password2" name="password2" aria-describedby="passwordHelp2" placeholder="Jelszó megerősítése" required>
            <small id="passwordHelp2" class="form-text text-muted">Add meg még egyszer a jelszót.</small>
          </div>
          <div class="text-center">
            <button type="submit" class="btn btn-primary btn-dark text-center">Regisztrálok</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</div>
