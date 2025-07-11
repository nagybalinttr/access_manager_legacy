<?php
if (!defined('RESTRICTED')) {
    exit('No direct script access allowed!');
}

$dataPack = isset($data['DataPack'][0]) ? $data['DataPack'][0] : null;
$title = isset($data['DataPack'][0]['title']) ? $data['DataPack'][0]['title'] : null;
$id = isset($data['DataPack'][0]['id']) ? $data['DataPack'][0]['id'] : null;
$cid = isset($data['DataPack'][0]['cid']) ? $data['DataPack'][0]['cid'] : null;
$SavedDatas = isset($data['DataPack'][0]['SavedDatas']) ? $data['DataPack'][0]['SavedDatas'] : null;
$comment = isset($data['DataPack'][0]['comment']) ? $data['DataPack'][0]['comment'] : null;
?>
<main class="group">
  <div class="container">
    <h1>Hozzáférés módosítása</h1>
    <form method="post" action="?page=password&method=savemodifygroup" id="needs-validation">
      <input name="cid" value="<?php echo $cid; ?>" readonly hidden />
      <input name="id" value="<?php echo $id; ?>" readonly hidden />
      <div class="datagroup form-group">
        <label for="title">Cím</label>
        <input type="text" class="form-control" id="title" name="title" value="<?php echo $title; ?>" aria-describedby="title" placeholder="Cím" required>
      </div>
      <?php
        $i = 0;
        foreach ($SavedDatas[0]['values'] as $SavedData):
          $rowType = isset($SavedData['type']) ? $SavedData['type'] : null;
          $buttonStatus = $rowType == 'password' ? 'checked' : '';
          $rowName = isset($SavedData['name']) ? $SavedData['name'] : null;
          $rowValue = isset($SavedData['value']) ? $SavedData['value'] : null;
      ?>
          <div class="datagroup" data-inputid="#fieldname-<?php echo $i; ?>">
            <div class="form-group">
              <label for="fieldname-<?php echo $i; ?>">Tárolt mező neve:</label>
              <input class="fieldtype" type="text" id="fieldname-<?php echo $i; ?>" name="field_type[]" value="<?php echo $rowType; ?>" required readonly hidden>
              <input type="text" class="form-control" name="field_name[]" value="<?php echo $rowName; ?>" placeholder="Mező neve" required />
            </div>
            <div class="form-group">
              <label for="fieldvalue-<?php echo $i; ?>">Tárolt mező értéke:</label>
              <div class="row">
                <input type="text" class="form-control col-sm-9" id="fieldvalue-<?php echo $i; ?>" name="field_value[]" value="<?php echo $rowValue; ?>" placeholder="Tárolandó érték" />
                <div class="col-sm-1"></div>
                <input type="checkbox" data-style="col-sm-2 form-control" data-toggle="toggle" data-on="<i class='fa fa-lock' /></i> Jelszó" data-off="<i class='fa fa-pencil' /></i> Szöveg" data-onstyle="success" data-offstyle="danger" <?php echo $buttonStatus; ?> />
              </div>
              <div class="row">
                <label for="fielddelete-<?php echo $i; ?>">Törlés:</label>
                <select name="field_delete[]" id="fielddelete-<?php echo $i; ?>">
                  <option value="0" selected>Akarod törölni?</option>
                  <option value="1">Igen</option>
                  <option value="0">Nem</option>
                </select>
              </div>
            </div>
          </div>
      <?php
        $i++;
        endforeach;
      ?>
      <div class="form-group">
        <label for="comment">Komment</label>
        <textarea id="comment" name="comment" class="form-control"><?php echo $comment; ?></textarea>
      </div>
      <button type="submit" class="btn btn-dark">Mentés</button>
    </form>
  </div>
</main>
