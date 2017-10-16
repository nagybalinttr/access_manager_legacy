<?php
if (!defined('RESTRICTED')) {
    exit('No direct script access allowed!');
}

$cid = isset($data['cid']) ? $data['cid'] : null;
?>

<main class="password">
  <h1>Password nézet</h1>
  <div class="form-row">
    <div class="form-group col-md-6">
      <label for="fieldname" class="col-form-label">Mező neve</label>
      <input type="fieldname" class="form-control" id="fieldname" name="fieldname" placeholder="Add meg a mező nevét">
    </div>
    <div class="form-group col-md-4">
      <label for="fieldtype" class="col-form-label">Mező típusa</label>
      <select id="fieldtype" class="form-control" name="fieldtype">
        <option value="" disabled selected>Válassz típust</option>
        <option value="text">Szöveg</option>
        <option value="password">Jelszó</option>
      </select>
    </div>
    <div class="form-group col-md-2">
      <!--
        jQuery
        <button onclick="getDatajQuery();" class="btn btn-primary">Hozzáadás</button>
      -->
      <button onclick="getDataJS();" class="btn btn-primary">Hozzáadás</button>
    </div>
  </div>

  <form id="newrow" method="post" action="?page=password&method=savenewpassword&cid=<?php echo $cid; ?>" style="display: none;">
    <div class="form-row">
      <div class="form-group col-md-12">
        <label for="title">Add meg a tárolt adatok nevét!</label>
        <input class="form-control" name="title" id="title" type="text" />
      </div>
      <div class="form-group col-md-12" id="dinamicform"></div>
      <div class="form-group col-md-12">
        <label for="">Komment</label>
        <textarea class="form-control col-md-12" name="comment"></textarea>
      </div>
    </div>
    <div class="form-row col-md-12 text-center">
      <button type="submit" class="btn btn-primary">Mentés</button>
    </div>

  </form>
</main>
