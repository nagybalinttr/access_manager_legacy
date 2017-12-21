<?php
  if (!defined('RESTRICTED')) {
      exit('No direct script access allowed!');
  }
?>

<div class="modal fade" id="renewsession" tabindex="-1" role="dialog" aria-labelledby="notification" aria-hidden="true">
  <div class="modal-dialog" role="document">
    <div class="modal-content">
      <div class="modal-header">
        <h3 class="modal-title text-center">Hamarosan le fog járni a munkamenete</h3>
        <button type="button" class="login-modal close" data-dismiss="modal" aria-label="Close">
          <span aria-hidden="true">&times;</span>
        </button>
      </div>
      <div class="modal-body text-center">
        <div class="downTime" style="color: black;"></div>
        <a href="#" id="renewingsession" class="btn btn-success login-button">Meghosszabbítom</a>
      </div>
    </div>
  </div>
</div>
