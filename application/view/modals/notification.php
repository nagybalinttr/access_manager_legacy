<?php
  if (!defined('RESTRICTED')) {
      exit('No direct script access allowed!');
  }
  $alertTitle = isset($notification['title']) ? $notification['title'] : null;
  $alertMsg = isset($notification['msg']) ? $notification['msg'] : null;
  $alertCode = isset($notification['code']) ? $notification['code'] : null;
  $alertClass = isset($notification['alertClass']) ? $notification['alertClass'] : null;
?>

<div class="modal fade" id="notification" tabindex="-1" role="dialog" aria-labelledby="notification" aria-hidden="true">
  <div class="modal-dialog" role="document">
    <div class="modal-content">
      <div class="modal-header">
        <h3 class="modal-title text-center"><?php echo $alertTitle; ?></h3>
        <button type="button" class="login-modal close" data-dismiss="modal" aria-label="Close">
          <span aria-hidden="true">&times;</span>
        </button>
      </div>
      <div class="modal-body">
        <div class="alert <?php echo 'alert-'.$alertClass; ?>" role="alert">
          <?php
            echo $alertMsg;
            echo ($alertMsg && $alertCode)? "<br />Kód:&nbsp;" . $alertCode : null;
          ?>
        </div>
      </div>
    </div>
  </div>
</div>

<script>
  $('#notification').modal('show');
</script>
