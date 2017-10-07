<?php
  if (!defined('RESTRICTED')) {
      exit('No direct script access allowed!');
  }
  $errorMsg = isset($loginError['msg']) ? $loginError['msg'] : null;
  $errorCode = isset($loginError['code']) ? $loginError['code'] : null;
?>
<div class="modal fade" id="loginError" tabindex="-1" role="dialog" aria-labelledby="loginError" aria-hidden="true">
  <div class="modal-dialog" role="document">
    <div class="modal-content">
      <div class="modal-header">
        <h3 class="modal-title text-center">Belépési hiba</h3>
        <button type="button" class="login-modal close" data-dismiss="modal" aria-label="Close">
          <span aria-hidden="true">&times;</span>
        </button>
      </div>
      <div class="modal-body">
        <div class="alert alert-danger" role="alert">
          <?php echo $errorMsg . "<br />Hibakód: " . $errorCode; ?>
        </div>
      </div>
    </div>
  </div>
</div>
