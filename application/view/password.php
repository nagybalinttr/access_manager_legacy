<?php
if (!defined('RESTRICTED')) {
    exit('No direct script access allowed!');
}

$cid = isset($data['cid']) ? $data['cid'] : null;
?>

<main class="password">
  <div class="container">
    <h1>Hozzáférés létrehozás</h1>
    <div class="row field-controller">
      <div class="form-group col-md-10">
        <label for="fieldname" class="col-form-label">Mező neve</label>
        <div class="row">
          <input type="fieldname" class="form-control col-sm-9" id="fieldname" name="fieldname" placeholder="Add meg a mező nevét">
          <div class="col-sm-1"></div>
          <input type="checkbox" data-style="col-sm-2 form-control" data-toggle="toggle" data-on="<i class='fa fa-lock' /></i> Jelszó" data-off="<i class='fa fa-pencil' /></i> Szöveg" data-onstyle="success" data-offstyle="danger" />
        </div>
      </div>
      <div class="form-group col-md-2">
        <!--
          jQuery
          <button onclick="getDatajQuery();" class="btn btn-primary">Hozzáadás</button>
        -->
        <button onclick="getDataJS();" class="btn btn-primary add">Hozzáadás</button>
      </div>
    </div>

    <form id="newrow" method="post" action="?page=password&method=savenewpassword&cid=<?php echo $cid; ?>" style="display: none;">
      <div class="form-row">
        <div class="form-group col-md-12">
          <div class="dinamicrow">
            <label for="title">Add meg a tárolt adatok nevét!</label>
            <input class="form-control" name="title" id="title" type="text" />
          </div>
        </div>
        <div class="form-group col-md-12" id="dinamicform"></div>
        <div class="form-group col-md-12">
          <div class="dinamicrow">
            <label for="">Komment</label>
            <textarea class="form-control col-md-12" name="comment"></textarea>
          </div>
        </div>
      </div>
      <div class="form-row col-md-12 text-center">
        <button type="submit" class="btn btn-primary">Mentés</button>
      </div>
    </form>
  </div>
</main>
