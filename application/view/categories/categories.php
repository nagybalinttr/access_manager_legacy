<?php
if (!defined('RESTRICTED')) {
    exit('No direct script access allowed!');
}

$categories = isset($data['categories']) ? $data['categories'] : null;
$page =  isset($data['page']) ? $data['page'] : 0;
$pages = isset($data['pages']) ? $data['pages'] : 0;

$UrlHelper = isset($data['url']) ? $data['url'] : null;

$notification = $data['session']->flashdata('notification');
$data['session']->unset_flashdata('notification');
if ($notification && $notification['file']) {
    include(SITE_ROOT . $notification['file']);
}

?>

<main class="categories">
  <div class="container">
    <!-- responsive -->
    <h1 class="hidden-sm-down">Kategória nézet</h1>
    <h1 class="text-center hidden-md-up">Kategória nézet</h1>
    <div class="row">
      <!-- desktop -->
      <div class="col-sm-12 col-md-6 hidden-sm-down">
        <a href="?page=categories&method=newcategories" class="btn btn-primary">
          <i class="fa fa-plus" aria-hidden="true"></i>
          Új kategória létrehozása
        </a>
      </div>
      <!-- mobile -->
      <div class="col-sm-12 col-md-6 text-center hidden-md-up">
        <a href="?page=categories&method=newcategories" class="btn btn-primary">
          <i class="fa fa-plus" aria-hidden="true"></i>
          Új kategória létrehozása
        </a>
      </div>
      <div class="col-sm-12 col-md-6">
        <form method="post" action="?page=search">
          <div class="row">
            <div class="col-sm-10">
              <input type="text" class="form-control" id="categorySearch" name="categorysearch" placeholder="Írd be a keresett kategóriát/csoportot">
            </div>
            <!-- desktop -->
            <div class="searchButton col-md-2 hidden-sm-down">
              <button type="submit" class="btn btn-primary">Keresés</button>
            </div>
            <!-- mobile -->
            <div class="col-sm-12 text-center hidden-md-up">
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
            $catid = isset($category['id']) ? $category['id'] : null;
            $catname = isset($category['name']) ? $category['name'] : null;
            $slug = isset($category['slug']) ? $category['slug'] : null;
            $SavedDatas = isset($category['SavedDatas']) ? $category['SavedDatas'] : null;
            echo '<div class="row">' . "\n";
              echo '<div class="pw-group col-sm-12">' . "\n";
                //kategória nev kiirasa
                echo '<div class="row justify-content-between">' . "\n";
                  echo '<div class="col-xs-12 col-md-12 category-row-container">' . "\n";
                    echo '<button type="button" class="category-name" data-target="#'.$slug.'">' . "\n";
                      echo '<i class="fa fa-eye fa-1x" aria-hidden="true"></i>' . "\n";
                      echo '<span class="hidden-sm-down">' . $data['text']->shortWrite($catname, 20) . '</span>' . "\n";
                      echo '<span class="hidden-md-up">' . $data['text']->shortWrite($catname) . '</span>' . "\n";
                      echo '<span class="badge badge-primary search-category-targets">' . count($SavedDatas) . '</span>' . "\n";
                    echo '</button>' . "\n";
                    echo '<div class="category-buttons">' . "\n";
                      echo '<a href="?page=password&method=add&cid='.$catid.'">' . "\n";
                        echo '<i class="fa fa-plus-square fa-2x" aria-hidden="true"></i>' . "\n";
                      echo '</a>' . "\n";

                      echo '<a href="?page=categories&method=modifycategory&cid='.$catid.'">' . "\n";
                        echo '<i class="fa fa-pencil fa-2x" aria-hidden="true"></i>' . "\n";
                      echo '</a>' . "\n";

                      echo '<a href="?page=categories&method=deletecategory&cid='.$catid.'" onclick="return confirm(\'Biztosan törölni akarja ezt a kategóriát?\');">' . "\n";
                        echo '<i class="fa fa-trash fa-2x" aria-hidden="true"></i>' . "\n";
                      echo '</a>' . "\n";
                    echo '</div>' . "\n";
                  echo '</div>' . "\n";

                echo '</div>' . "\n";
                //kategorian belul levo jelszavak
                echo '<div class="row">' . "\n";
                  echo '<div class="col-sm-12">' . "\n";
                    echo '<div class="pw-group-container collapse multi-collapse" id="'.$slug.'">' . "\n";
                      echo '<div class="row">' . "\n";
                        echo '<div class="col-sm-12 text-center">' . "\n";
                          echo '<h3>'.$catname.'</h3>';
                        echo '</div>' . "\n";
                      echo '</div>' . "\n";
                      if (!empty($SavedDatas)) {
                        $datasLength = count($SavedDatas);
                        $j = 0;
                        foreach ($SavedDatas as $SavedData) {
                          $title = isset($SavedData['title']) ? $SavedData['title'] : null;
                          $pwid = isset($SavedData['id']) ? $SavedData['id'] : null;
                          $values = isset($SavedData['values']) ? $SavedData['values'] : null;
                          $comment = isset($SavedData['comment']) ? $SavedData['comment'] : null;
                          echo '<div class="pw-group-body">' . "\n";
                          echo '<div class="row">' . "\n";
                            echo '<div class="col-sm-10 pw-group-subtitle-row text-left">' . "\n";
                              echo '<h5>'.$title.'</h5>' . "\n";
                            echo '</div>' . "\n";
                            echo '<div class="col-sm-2 pw-group-subtitle-row text-right">' . "\n";
                              echo '<a href="?page=password&method=modify&id='.$pwid.'">' . "\n";
                                echo '<i class="fa fa-pencil fa-2x" aria-hidden="true"></i>';
                              echo '</a>' . "\n";
                              echo '<a href="?page=password&method=delete&id='.$pwid.'" onclick="return confirm(\'Biztosan törölni akarja ezt a hozzáférést?\');">' . "\n";
                                echo '<i class="fa fa-trash fa-2x" aria-hidden="true"></i>';
                              echo '</a>' . "\n";
                            echo '</div>' . "\n";
                          echo '</div>' . "\n";
                          foreach ($values as $value) {
                            $valueName = isset($value['name']) ? $value['name'] : null;
                            $valueType = isset($value['type']) ? $value['type'] : null;
                            $valueValue = isset($value['value']) ? $value['value'] : null;
                            echo '<div id="container_item_'.$i.'">';
                              echo '<label class="itemFieldName" for="item_'.$i.'"><h6>'.$valueName.'</h6></label>';
                              echo '<div class="input-group mb-2 mb-sm-0">';
                              echo '<input id="item_'.$i.'" class="form-control" type="'.$valueType.'" value="'.$valueValue.'" />';
                              if ($valueType == 'password') {
                                //echo '<div class="input-group-addon" onclick="visiblePwjQuery(\'item_'.$i.'\')"><i class="fa fa-eye" aria-hidden="true"></i></div>';
                                echo '<div class="input-group-addon" onclick="visiblePwJS(\'item_'.$i.'\');"><i class="fa fa-eye" aria-hidden="true"></i></div>';
                              }
                              echo '<div class="input-group-addon" id="button_'.$i.'" onclick="copy(\'item_'.$i.'\', \'button_'.$i.'\')">' . "\n";
                              echo '<i class="fa fa-files-o" aria-hidden="true"></i>' . "\n";
                              echo '</div>' . "\n";
                              echo '</div>';
                            echo '</div>';
                            $i++;
                          }
                          echo '<div>' . "\n";
                            echo '<div>Komment:<br /></div>' . "\n";
                            echo '<div class="form-control">' . "\n";
                            echo $comment != null ? $comment : '&nbsp;' . "\n";
                            echo '</div>' . "\n";
                          echo '</div>' . "\n";
                          echo '</div>' . "\n";
                          if ($j < $datasLength - 1) {
                            echo '<hr />' . "\n";
                          }
                          $j++;
                        }
                      } else {
                        echo '<div>' . "\n";
                          echo 'Üres kategória';
                        echo '</div>' . "\n";
                      }
                    echo '</div>' . "\n";
                  echo '</div>' . "\n";
                echo '</div>' . "\n";
              echo '</div>' . "\n";
            echo '</div>' . "\n";
            $targets .= $category['slug'] . ' ';
          }

          if ($pages > 0) {
            $leftStep = (($page - 1) > 0) ? $page - 1 : 0;
            $rightStep = (($page + 1) < $pages) ? ($page + 1) : ($pages - 1);
            echo '<div class="row">
              <div class="col-sm-12">
                <nav class="container categories-pagination">
                  <ul class="pagination justify-content-center">' . "\n";
                  echo '<li class="page-item"><a class="page-link" href="' . $UrlHelper->base_url('?page=categories&p=0') . '">««</a></li>' . "\n";
                  echo '<li class="page-item"><a class="page-link" href="' . $UrlHelper->base_url('?page=categories&p='.$leftStep) . '">«</a></li>' . "\n";
                  for ($i = 0; $i < $pages; $i++) {
                    $status = $i == $page ? true : false;
                    if ($status) {
                      echo '<li class="active page-item"><a class="page-link">' . ($i + 1) . '</a></li>' . "\n";
                    } else {
                      echo '<li class="page-item"><a class="page-link" href="' . $UrlHelper->base_url('?page=categories&p='.$i) . '">' . ($i + 1) . '</a></li>' . "\n";
                    }
                  }
                  echo '<li class="page-item"><a class="page-link" href="' . $UrlHelper->base_url('?page=categories&p='.$rightStep) . '">»</a></li>' . "\n";
                  echo '<li class="page-item"><a class="page-link" href="' . $UrlHelper->base_url('?page=categories&p='.($pages - 1)) . '">»»</a></li>' . "\n";
            echo '</ul>
                </nav>
              </div>
            </div>' . "\n";

            echo '<div class="row">
              <div class="col-sm-12 text-center">
                ' . ($page + 1) . ' / ' . $pages . '
              </div>
            </div>' . "\n";
          }
      } else {
        echo '<div class="text-center"><h4>Még nincs tárolt kategóriád!</h4></div>';
      }
    ?>
  </div>
</main>
