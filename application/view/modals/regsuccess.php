<?php
  if (!defined('RESTRICTED')) {
      exit('No direct script access allowed!');
  }
  $successMsg = isset($regSuccess['msg']) ? $regSuccess['msg'] : null;
?>
<div class="modal fade" id="regSuccess" tabindex="-1" role="dialog" aria-labelledby="regSuccess" aria-hidden="true">
  <div class="modal-dialog" role="document">
    <div class="modal-content">
      <div class="modal-header">
        <h3 class="modal-title text-center">Sikeres regisztráció</h3>
        <button type="button" class="login-modal close" data-dismiss="modal" aria-label="Close">
          <span aria-hidden="true">&times;</span>
        </button>
      </div>
      <div class="modal-body">
        <div class="alert alert-success" role="alert">
          <?php echo $successMsg; ?>
        </div>
      </div>
    </div>
  </div>
</div>
