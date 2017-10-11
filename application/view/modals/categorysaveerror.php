<?php
  if (!defined('RESTRICTED')) {
      exit('No direct script access allowed!');
  }
  $msg = isset($CategorySaveError['msg']) ? $CategorySaveError['msg'] : null;
  $code = isset($CategorySaveError['code']) ? $CategorySaveError['code'] : null;
?>
<div class="modal fade" id="categorySaveError" tabindex="-1" role="dialog" aria-labelledby="categorySaveError" aria-hidden="true">
  <div class="modal-dialog" role="document">
    <div class="modal-content">
      <div class="modal-header">
        <h3 class="modal-title text-center">Sikertelen mentés!</h3>
        <button type="button" class="login-modal close" data-dismiss="modal" aria-label="Close">
          <span aria-hidden="true">&times;</span>
        </button>
      </div>
      <div class="modal-body">
        <div class="alert alert-danger" role="alert">
          <?php echo $msg . "<br />Hibakód: " . $code; ?>
        </div>
      </div>
    </div>
  </div>
</div>
