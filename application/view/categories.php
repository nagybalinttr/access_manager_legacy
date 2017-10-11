<?php
if (!defined('RESTRICTED')) {
    exit('No direct script access allowed!');
}

$categories = isset($data['categories']) ? $data['categories'] : null;

$successSave = $data['session']->flashdata('successSave');
$data['session']->unset_flashdata('successSave');
if ($successSave) {
    include(SITE_ROOT . $successSave['file']);
    echo "<script>";
    echo "$('#successSave').modal('show');";
    echo "</script>";
}

$CategorySaveError = $data['session']->flashdata('categorySaveError');
$data['session']->unset_flashdata('categorySaveError');
if ($CategorySaveError) {
    include(SITE_ROOT . $CategorySaveError['file']);
    echo "<script>";
    echo "$('#categorySaveError').modal('show');";
    echo "</script>";
}

$CategoryDeleteError = $data['session']->flashdata('categoryDeleteError');
$data['session']->unset_flashdata('categoryDeleteError');
if ($CategoryDeleteError) {
    include(SITE_ROOT . $CategoryDeleteError['file']);
    echo "<script>";
    echo "$('#categoryDeleteError').modal('show');";
    echo "</script>";
}

$CategoryDeleteSuccess = $data['session']->flashdata('categoryDeleteSuccess');
$data['session']->unset_flashdata('categoryDeleteSuccess');
if ($CategoryDeleteSuccess) {
    include(SITE_ROOT . $CategoryDeleteSuccess['file']);
    echo "<script>";
    echo "$('#categoryDeleteSuccess').modal('show');";
    echo "</script>";
}

?>
<main class="categories">
  <div class="container">
    <h1>Kategória nézet</h1>
    <div class="row">
      <div class="col-sm-12 col-md-6">
        <a href="?page=categories&method=newcategories" class="btn btn-primary">
          <i class="fa fa-plus" aria-hidden="true"></i>
          Új kategória létrehozása
        </a>
      </div>
      <div class="col-sm-12 col-md-6">
        <form>
          <div class="row">
            <div class="col-sm-10">
              <input type="email" class="form-control" id="categorySearch" name="categorysearch" placeholder="Írd be a keresett kategóriát">
            </div>
            <div class="col-sm-2">
              <button type="submit" class="btn btn-primary">Keresés</button>
            </div>
          </div>
        </form>
      </div>
    </div>

    <?php
      $targets = null;
      foreach ($categories as $category) {
        echo '<div class="row">' . "\n";
          echo '<div class="col" style="border: 1px solid black;">' . "\n";
            //kategória nev kiirasa
            echo '<div class="row justify-content-between">' . "\n";
              echo '<div class="col-sm-12 col-md-10">' . "\n";
                echo '<div data-toggle="collapse" data-target="#'.$category['slug'].'">' . "\n";
                  echo '<i class="fa fa-eye fa-1x" aria-hidden="true"></i>' . $category['name'] . "\n";
                echo '</div>' . "\n";
              echo '</div>' . "\n";

              echo '<div class="col-sm-12 col-md-2" >' . "\n";
                echo '<div style="float: right;">' . "\n";
                  echo '<a href="?page=categories&method=modifycategory&cid='.$category['id'].'">' . "\n";
                    echo '<i class="fa fa-pencil fa-2x" aria-hidden="true"></i>' . "\n";
                  echo '</a>' . "\n";

                  echo '<a href="?page=categories&method=deletecategory&cid='.$category['id'].'" onclick="return confirm(\'Biztosan törölni akarja ezt a kategóriát?\');">' . "\n";
                    echo '<i class="fa fa-trash fa-2x" aria-hidden="true"></i>' . "\n";
                  echo '</a>' . "\n";
                echo '</div>' . "\n";
              echo '</div>' . "\n";
            echo '</div>' . "\n";
            //kategorian belul levo jelszavak
            echo '<div class="row">' . "\n";
              echo '<div class="col">' . "\n";
                echo '<div class="collapse multi-collapse" id="'.$category['slug'].'">' . "\n";
                  echo '<div class="card card-body">' . "\n";
                    echo 'ide jonnek a jelszavak' . "\n"; //TODO
                  echo '</div>' . "\n";
                echo '</div>' . "\n";
              echo '</div>' . "\n";
            echo '</div>' . "\n";
          echo '</div>' . "\n";
        echo '</div>' . "\n";
        $targets .= $category['slug'] . ' ';
      }
    ?>
  </div>
</main>
