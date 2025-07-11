<?php
  if (!defined('RESTRICTED')) {
      exit('No direct script access allowed!');
  }
?>

<div class="modal fade" id="copySuccess" tabindex="-1" role="dialog" aria-hidden="true">
  <div class="modal-dialog" role="document">
    <div class="modal-content">
      <div class="modal-header">
        <h5 class="modal-title">Sikeres Másolás</h5>
        <button type="button" class="close" data-dismiss="modal" aria-label="Close">
          <span aria-hidden="true">&times;</span>
        </button>
      </div>
      <div class="modal-body">
        <div class="alert alert-success" role="alert">
          A másolt érték: <div id="copiedValue"></div>
        </div>
      </div>
    </div>
  </div>
</div>

<div class="modal fade" id="copyError" tabindex="-1" role="dialog" aria-hidden="true">
  <div class="modal-dialog" role="document">
    <div class="modal-content">
      <div class="modal-header">
        <h5 class="modal-title">Hiba lépett fel másolás közben!</h5>
        <button type="button" class="close" data-dismiss="modal" aria-label="Close">
          <span aria-hidden="true">&times;</span>
        </button>
      </div>
      <div class="modal-body">
        <div class="alert alert-danger" role="alert">
          Keresse fel az oldal adminisztrátorát!
        </div>
      </div>
    </div>
  </div>
</div>
