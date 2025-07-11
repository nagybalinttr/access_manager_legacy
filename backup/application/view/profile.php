<?php
if (!defined('RESTRICTED')) {
    exit('No direct script access allowed!');
}

$lastname = isset($data['personaldata']['lastname']) ? html_entity_decode($data['personaldata']['lastname']) : null;
$firstname = isset($data['personaldata']['firstname']) ? html_entity_decode($data['personaldata']['firstname']) : null;
$email = isset($data['personaldata']['email']) ? html_entity_decode($data['personaldata']['email']) : null;

$notification = $data['session']->flashdata('notification');
$data['session']->unset_flashdata('notification');
if ($notification && $notification['file']) {
    include(SITE_ROOT . $notification['file']);
}

?>
<main class="profile">
  <div class="container">
    <h1>Profil nézet</h1>
    <div class="sub-container">
      <form method="post" action="?page=profile&method=personaldata">
        <div class="row">
          <div class="col">
            <h4>Személyes adatok</h4>
          </div>
        </div>
        <div class="row">
          <div class="col">
            <input type="text" class="form-control" placeholder="Vezeték név" name="lastname" value="<?php echo $lastname; ?>">
          </div>
          <div class="col">
            <input type="text" class="form-control" placeholder="Keresztnév" name="firstname" value="<?php echo $firstname; ?>">
          </div>
        </div>
        <div class="row">
          <div class="col">
            <input type="text" class="form-control" placeholder="Email cím" name="email" value="<?php echo $email; ?>">
          </div>
        </div>
        <div class="row">
          <div class="col">
            <button type="submit" class="btn btn-dark">Mentés</button>
          </div>
        </div>
      </form>

      <form method="post" action="?page=profile&method=newpassword">
        <div class="row">
          <div class="col">
            <h4>Jelszó módosítás</h4>
          </div>
        </div>
        <div class="row">
          <div class="col">
            <input type="password" class="form-control" placeholder="Jelenlegi jelszó" name="currentPW">
          </div>
        </div>
        <div class="row">
          <div class="col">
            <input type="password" class="form-control" placeholder="Új jelszó" name="newPW">
          </div>
          <div class="col">
            <input type="password" class="form-control" placeholder="Új jelszó megerősítése" name="newPW2">
          </div>
        </div>
        <div class="row">
          <div class="col">
            <button type="submit" class="btn btn-dark">Mentés</button>
          </div>
        </div>
      </form>
    </div>
  </div>
</main>
