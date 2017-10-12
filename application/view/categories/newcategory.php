<?php
if (!defined('RESTRICTED')) {
    exit('No direct script access allowed!');
}

$cid = isset($data['category'][0]['id']) ? $data['category'][0]['id'] : null;
$name = isset($data['category'][0]['name']) ? $data['category'][0]['name'] : null;
$title = $name ? 'Kategória módosítás' : 'Új kategória létrehozás';
$method = $name ? 'savemodifycategory' : 'savecategory';
?>
<main class="newcategory">
  <div class="container">
    <h1><?php echo $title; ?></h1>
    <form method="post" action="?page=categories&method=<?php echo $method; ?>" id="needs-validation">
      <div class="form-group">
        <label for="catname">Kategória név</label>
        <input type="text" class="form-control" id="catname" name="catname" value="<?php echo $name; ?>" aria-describedby="catname" placeholder="Kategória név" required>
        <small id="catname" class="form-text text-muted">Írd be a ketegória nevét</small>
      </div>
      <button type="submit" class="btn btn-primary">Mentés</button>
    </form>
  </div>
</main>
