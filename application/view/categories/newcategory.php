<?php
if (!defined('RESTRICTED')) {
    exit('No direct script access allowed!');
}
?>
<main class="newcategory">
  <div class="container">
    <h1>Új kategória mentése</h1>
    <form method="post" action="?page=categories&method=savecategory">
      <div class="form-group">
        <label for="catname">Kategória név</label>
        <input type="text" class="form-control" id="catname" name="catname" aria-describedby="catname" placeholder="Kategória név">
        <small id="catname" class="form-text text-muted">Írd be a ketegória nevét</small>
      </div>
      <button type="submit" class="btn btn-primary">Mentés</button>
    </form>
  </div>
</main>
