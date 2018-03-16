<?php
if (!defined('RESTRICTED')) {
    exit('No direct script access allowed!');
}
?>
<div id="clouds">
  <div class="cloud x1"></div>
  <div class="cloud x1_5"></div>
  <div class="cloud x2"></div>
  <div class="cloud x3"></div>
  <div class="cloud x4"></div>
  <div class="cloud x5"></div>
</div>
<div class='c'>
  <div class='_404'>404</div>
  <hr>
  <div class='_1'>Az oldal</div>
  <div class='_2'>nem található</div>
  <a class='btn' href="<?php echo $data['url']->base_url(); ?>">Vissza a Marsra</a>
</div>
