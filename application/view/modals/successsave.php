<?php
  if (!defined('RESTRICTED')) {
      exit('No direct script access allowed!');
  }
  $successMsg = isset($successSave['msg']) ? $successSave['msg'] : null;
?>
<div class="modal fade" id="successSave" tabindex="-1" role="dialog" aria-labelledby="successSave" aria-hidden="true">
  <div class="modal-dialog" role="document">
    <div class="modal-content">
      <div class="modal-header">
        <h3 class="modal-title text-center">Sikeres mentés!</h3>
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
