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
      cid:
      <input name="cid" value="<?php echo $cid; ?>" readonly /><br>
      id:
      <input name="id" value="<?php echo $id; ?>" readonly />
      <div class="form-group">
        <label for="title">Cím</label>
        <input type="text" class="form-control" id="title" name="title" value="<?php echo $title; ?>" aria-describedby="title" placeholder="Cím" required>
      </div>
      <?php
        foreach ($SavedDatas[0]['values'] as $SavedData) {
          $rowType = $SavedData['type'];
          $rowName = $SavedData['name'];
          $rowValue = $SavedData['value'];
          echo '<div class="form-group">' . "\n";
          echo '<label for="catname">' . "\n";
            echo $rowName . "\n";
          echo '</label>' . "\n";
          echo '<input type="text" name="field_type[]" value="'.$rowType.'" required readonly>' . "\n";
          echo '<input type="text" class="form-control" name="field_name[]" value="'.$rowName.'" placeholder="Mező neve" required>' . "\n";
            echo '<div class="row">' . "\n";
              echo '<input type="'.$rowType.'" class="form-control col-sm-10" id="catname" name="field_value[]" value="'.$rowValue.'" aria-describedby="catname" placeholder="'.$rowName.'" required>' . "\n";
              echo '<input type="checkbox" data-style="col-sm-2" data-toggle="toggle" data-on="<i class=\'fa fa-lock\' /></i> Jelszó" data-off="<i class=\'fa fa-pencil\' /></i> Szöveg" data-onstyle="success" data-offstyle="danger">' . "\n";
            echo '</div>' . "\n";
          echo '</div>' . "\n";
        }
      ?>
      <div class="form-group">
        <label for="comment">Komment</label>
        <textarea id="comment" name="comment" class="form-control"><?php echo $comment; ?></textarea>
      </div>
      <button type="submit" class="btn btn-primary">Mentés</button>
    </form>
  </div>
</main>
