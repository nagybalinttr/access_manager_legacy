<?php
  if (!defined('RESTRICTED')) {
      exit('No direct script access allowed!');
  }
  $msg = isset($CategoryDeleteSuccess['msg']) ? $CategoryDeleteSuccess['msg'] : null;
?>
<div class="modal fade" id="categoryDeleteSuccess" tabindex="-1" role="dialog" aria-labelledby="categoryDeleteSuccess" aria-hidden="true">
  <div class="modal-dialog" role="document">
    <div class="modal-content">
      <div class="modal-header">
        <h3 class="modal-title text-center">Sikeres törlés!</h3>
        <button type="button" class="login-modal close" data-dismiss="modal" aria-label="Close">
          <span aria-hidden="true">&times;</span>
        </button>
      </div>
      <div class="modal-body">
        <div class="alert alert-success" role="alert">
          <?php echo $msg; ?>
        </div>
      </div>
    </div>
  </div>
</div>
