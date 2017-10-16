<?php
if (!defined('RESTRICTED')) {
    exit('No direct script access allowed!');
}

$categories = isset($data['categories']) ? $data['categories'] : null;

$notification = $data['session']->flashdata('notification');
$data['session']->unset_flashdata('notification');
if ($notification && $notification['file']) {
    include(SITE_ROOT . $notification['file']);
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
      $i = 0;
      if ($categories) {
          foreach ($categories as $category) {
            echo '<div class="row">' . "\n";
              echo '<div class="col-sm-12" style="border: 1px solid black;">' . "\n";
                //kategória nev kiirasa
                echo '<div class="row justify-content-between">' . "\n";
                  echo '<div class="col-xs-8 col-md-10">' . "\n";
                    echo '<div data-toggle="collapse" data-target="#'.$category['slug'].'">' . "\n";
                      echo '<i class="fa fa-eye fa-1x" aria-hidden="true"></i>' . $category['name'] . "\n";
                    echo '</div>' . "\n";
                  echo '</div>' . "\n";

                  echo '<div class="col-xs-4 col-md-2" >' . "\n";
                    echo '<div style="float: right;">' . "\n";
                      echo '<a href="?page=password&method=add&cid='.$category['id'].'">' . "\n";
                        echo '<i class="fa fa-plus-square fa-2x" aria-hidden="true"></i>' . "\n";
                      echo '</a>' . "\n";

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
                  echo '<div class="col-sm-12">' . "\n";
                    echo '<div class="collapse multi-collapse" id="'.$category['slug'].'">' . "\n";
                      echo '<div class="card card-body">' . "\n";
                        if (!empty($category['SavedDatas'])) {
                          foreach ($category['SavedDatas'] as $SavedData) {
                            echo $SavedData['title'];
                            foreach ($SavedData['values'] as $row) {
                              echo '<div id="container_item_'.$i.'">';
                              echo '<label for="item_'.$i.'">'.$row['value'].'</label>';
                                if ($row['type'] == 'password') {
                                  echo '<div class="input-group mb-2 mb-sm-0">';
                                  //echo '<div class="input-group-addon" onclick="visiblePwjQuery(\'item_'.$i.'\')"><i class="fa fa-eye" aria-hidden="true"></i></div>';
                                  echo '<div class="input-group-addon" onclick="visiblePwJS(\'item_'.$i.'\')"><i class="fa fa-eye" aria-hidden="true"></i></div>';
                                  echo '<input id="item_'.$i.'" class="form-control" type="'.$row['type'].'" value="'.$row['value'].'" />';
                                  echo '</div>';
                                } else {
                                echo '<input id="item_'.$i.'" class="form-control" type="'.$row['type'].'" value="'.$row['value'].'" />';
                                }
                              echo '</div>';
                              $i++;
                            }
                            echo "Komment:<br />".$SavedData['comment'];
                          }
                        } else {
                          echo 'Üres kategória';
                        }
                      echo '</div>' . "\n";
                    echo '</div>' . "\n";
                  echo '</div>' . "\n";
                echo '</div>' . "\n";
              echo '</div>' . "\n";
            echo '</div>' . "\n";
            $targets .= $category['slug'] . ' ';
          }
      } else {
        echo '<div class="text-center"><h4>Még nincs tárolt kategóriád!</h4></div>';
      }
    ?>
  </div>
</main>
