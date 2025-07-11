<?php
if (!defined('RESTRICTED')) {
    exit('No direct script access allowed!');
}

$results = isset($data['results']) ? $data['results'] : null;
$targets = isset($data['targets']) ? $data['targets'] : '-';
?>
<main class="search">
  <div class="container">
    <h1>Keresési eredmények</h1>
    <h5>Találatok: <?php echo $targets; ?></h5>
      <?php
          if ($results) {
              foreach ($results as $result) {
                  $cid = isset($result['cid']) ? $result['cid'] : null;
                  $cat_name = isset($result['catname']) ? $result['catname']  : null;
                  $datas = !empty($result['data']) ? $result['data'] : null;
                  $comment = isset($result['comment']) ? $result['comment'] : null;
                  echo '
              <div class="col-sm-12 search-row-container">
                <div class="category-name" data-toggle="collapse" data-target="#searchresults-'.$cid.'">
                  <i class="fa fa-eye fa-1x" aria-hidden="true"></i>
                  ' . $cat_name . '
                  <span class="badge badge-custom search-category-targets">Találat: ' . count($datas) . '</span>
                </div>
              ' . "\n";
                  if ($datas) {
                      echo '<div id="searchresults-'.$cid.'" class="collapse pw-group-container" role="tabpanel">' . "\n";
                      echo '<div class="row">' . "\n";
                      echo '<div class="col-sm-12 pw-group-subtitle-row text-center">' . "\n";
                      echo '<h3 class="title">'.$cat_name.'</h3>' . "\n";
                      echo '</div>' . "\n";
                      echo '</div>' . "\n";
                      $j = 0;
                      foreach ($datas as $data) {
                          $pwid = isset($data['pwid']) ? $data['pwid'] : null;
                          $title = isset($data['title']) ? $data['title'] : null;
                          $access = isset($data['access']) ? $data['access'] : null;
                          $comment = isset($data['comment']) ? $data['comment'] : null;

                          if ($access) {
                              echo '<div class="pw-group-body">' . "\n";
                              echo '<div class="row">' . "\n";
                              echo '<div class="col-sm-12 text-left">' . "\n";
                              echo '<h5>'.$title.'</h5>' . "\n";
                              echo '</div>' . "\n";
                              echo '</div>' . "\n";
                              echo '<div class="row">' . "\n";

                              $i = 0;
                              foreach ($access as $row) {
                                  $rowName = isset($row['name']) ? $row['name'] : null;
                                  $rowType = isset($row['type']) ? $row['type'] : null;
                                  $rowValue = isset($row['value']) ? $row['value'] : null;
                                  echo '<div id="container_item_'.$pwid.'_'.$i.'" class="col-sm-12">' . "\n";
                                  echo '<label class="itemFieldName" for="item_'.$pwid.'_'.$i.'"><h6>'.$rowName.'</h6></label>' . "\n";
                                  echo '<div class="input-group mb-2 mb-sm-0">' . "\n";
                                  echo '<input id="item_'.$pwid.'_'.$i.'" class="form-control" type="'.$rowType.'" value="'.$rowValue.'" />' . "\n";
                                  if ($row['type'] == 'password') {
                                      //echo '<div class="input-group-addon" onclick="visiblePwjQuery(\'item_'.$pwid.'_'.$i.'\')"><i class="fa fa-eye" aria-hidden="true"></i></div>';
                                      echo '<div class="input-group-addon" onclick="visiblePwJS(\'item_'.$pwid.'_'.$i.'\');"><i class="fa fa-eye" aria-hidden="true"></i></div>';
                                  }
                                  echo '<div class="input-group-addon" id="button_'.$pwid.'_'.$i.'" onclick="copy(\'item_'.$pwid.'_'.$i.'\', \'button_'.$pwid.'_'.$i.'\')">' . "\n";
                                  echo '<i class="fa fa-files-o" aria-hidden="true"></i>' . "\n";
                                  echo '</div>' . "\n";
                                  echo '</div>' . "\n";
                                  echo '</div>' . "\n";
                                  $i++;
                              }

                              echo '<div class="col-sm-12">' . "\n";
                              echo '<div>Komment:<br /></div>' . "\n";
                              echo '<div class="form-control">' . "\n";
                              echo $comment . '&nbsp;' . "\n";
                              echo '</div>' . "\n";
                              echo '</div>' . "\n";
                              echo '</div>' . "\n";
                              echo '</div>' . "\n";

                              if ($j < count($datas) - 1) {
                                  echo '<hr />' . "\n";
                              }
                              $j++;
                          } else {
                              echo '<div class="empty-data">' . " \n ";
                                echo 'Még nem hoztál létre hozzáférést ebben a kategóriában' . "\n";
                              echo '</div>' . "\n";
                          }
                      }
                      echo '</div>' . "\n";
                  } else {
                      echo '<div class="empty-data">' . " \n ";
                        echo 'Még nem hoztál létre hozzáférést ebben a kategóriában' . "\n";
                      echo '</div>' . "\n";
                  }
                  echo '</div>' . "\n";
              }
          }
      ?>
  </div>
</main>
