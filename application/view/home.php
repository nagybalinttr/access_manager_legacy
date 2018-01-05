<?php
if (!defined('RESTRICTED')) {
    exit('No direct script access allowed!');
}

$notification = $data['session']->flashdata('notification');
$data['session']->unset_flashdata('notification');
if ($notification && $notification['file']) {
    include(SITE_ROOT . $notification['file']);
}

$UrlObj = isset($data['url']) ? $data['url'] : null;
?>
<main class="home">
    <div class="container-full-width middle">
        <div class="container first-section">
            <div class="text-center lock white">
              <i class="fa fa-lock fa-4x" aria-hidden="true"></i>
            </div>
            <div class="text-center title">
              <h1 class="white">Jelszó menedzser</h1>
            </div>
            <hr />
            <div class="text-center white title">
              <h2>Hozzáférések - Bárhol - Bármikor - Biztonságosan</h2>
            </div>
        </div>
    </div>

    <div class="container-full-width">
        <div id="first" class="container second-section">
            <div class="text-center dark title">
              <h1>Képernyő képek</h1>
            </div>
            <hr class="dark screen">
            <div class="row">
              <div class="text-center screen-shot col-sm-6 col-md-4">
                <img class="rounded" style="width: 200px; height: 200px;"
                src="<?php echo $UrlObj->base_url('assets/img/screen/mini-001.png'); ?>"
                data-src="<?php echo $UrlObj->base_url('assets/img/screen/001.png'); ?>"
                data-next="<?php echo $UrlObj->base_url('assets/img/screen/002.png'); ?>"
                data-prew="<?php echo $UrlObj->base_url('assets/img/screen/006.png'); ?>"
                onclick="showImg(this);" />
              </div>

              <div class="text-center screen-shot col-sm-6 col-md-4">
                <img class="rounded" style="width: 200px; height: 200px;"
                src="<?php echo $UrlObj->base_url('assets/img/screen/mini-002.png'); ?>"
                data-src="<?php echo $UrlObj->base_url('assets/img/screen/002.png'); ?>"
                data-next="<?php echo $UrlObj->base_url('assets/img/screen/003.png'); ?>"
                data-prew="<?php echo $UrlObj->base_url('assets/img/screen/001.png'); ?>"
                onclick="showImg(this);" />
              </div>

              <div class="text-center screen-shot col-sm-6 col-md-4">
                <img class="rounded" style="width: 200px; height: 200px;"
                src="<?php echo $UrlObj->base_url('assets/img/screen/mini-003.png'); ?>"
                data-src="<?php echo $UrlObj->base_url('assets/img/screen/003.png'); ?>"
                data-next="<?php echo $UrlObj->base_url('assets/img/screen/004.png'); ?>"
                data-prew="<?php echo $UrlObj->base_url('assets/img/screen/002.png'); ?>"
                onclick="showImg(this);" />
              </div>

              <div class="text-center screen-shot col-sm-6 col-md-4">
                <img class="rounded" style="width: 200px; height: 200px;"
                src="<?php echo $UrlObj->base_url('assets/img/screen/mini-004.png'); ?>"
                data-src="<?php echo $UrlObj->base_url('assets/img/screen/004.png'); ?>"
                data-next="<?php echo $UrlObj->base_url('assets/img/screen/005.png'); ?>"
                data-prew="<?php echo $UrlObj->base_url('assets/img/screen/003.png'); ?>"
                onclick="showImg(this);" />
              </div>

              <div class="text-center screen-shot col-sm-6 col-md-4">
                <img class="rounded" style="width: 200px; height: 200px;"
                src="<?php echo $UrlObj->base_url('assets/img/screen/mini-005.png'); ?>"
                data-src="<?php echo $UrlObj->base_url('assets/img/screen/005.png'); ?>"
                data-next="<?php echo $UrlObj->base_url('assets/img/screen/006.png'); ?>"
                data-prew="<?php echo $UrlObj->base_url('assets/img/screen/004.png'); ?>"
                onclick="showImg(this);" />
              </div>

              <div class="text-center screen-shot col-sm-6 col-md-4">
                <img class="rounded" style="width: 200px; height: 200px;"
                src="<?php echo $UrlObj->base_url('assets/img/screen/mini-006.png'); ?>"
                data-src="<?php echo $UrlObj->base_url('assets/img/screen/006.png'); ?>"
                data-next="<?php echo $UrlObj->base_url('assets/img/screen/001.png'); ?>"
                data-prew="<?php echo $UrlObj->base_url('assets/img/screen/005.png'); ?>"
                onclick="showImg(this);" />
              </div>
            </div>
        </div>
    </div>

    <div class="container-full-width middle">
        <div id="second" class="container third-section">
            Container
        </div>
    </div>
</main>

<div id="imgShow">
  <div class="relative-container">
    <div class="img-container">
        <div id="close" class="close">X</div>
        <div id="prew" class="prew"><</div>
        <img id="imgShowFull" src="" width="900" />
        <div id="next" class="next">></div>
    </div>
  </div>
</div>
