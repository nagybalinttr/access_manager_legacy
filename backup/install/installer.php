<?php
if (!defined('RESTRICTED')) {
    exit('No direct script access allowed!');
}

$error = json_decode($_COOKIE['errors'], true);
unset($_COOKIE['errors']);
setcookie('errors', null, -1, '/');
?>
<h1 class="text-center">Telepítési varázsló</h1>
<?php
  if ($error['msg']) {
    echo '<div class="alert alert-danger" role="alert">'.$error['msg'].'</div>';
  }
?>
<form method="post" action="checkdata.php">
  <h5>Projekt folder elérés</h5>
  <div class="form-group <?php echo $error['apacheDocumentRoot'] === false ? 'has-danger' : null; ?>">
    <label class="form-control-label" for="apacheDocumentRoot">Apache szerver DocumentRoot útvonala</label>
    <input type="text" name="apacheDocumentRoot" class="form-control <?php echo $error['apacheDocumentRoot'] === false ? 'form-control-danger' : null; ?>" id="apacheDocumentRoot" aria-describedby="host" placeholder="Adja meg az apache szerver document root elérésének útvonalát" value="<?php echo $_SERVER['DOCUMENT_ROOT']; ?>/">
    <small id="apacheDocumentRoot" class="<?php echo $error['apacheDocumentRoot'] === false ? 'form-control-feedback' : 'form-text text-muted'; ?>">Ettől az értéktől csak akkor térjen el ha az itt szereplő adat biztosan helytelen!</small>
  </div>

  <div class="form-group <?php echo $error['projectFolder'] === false ? 'has-danger' : null; ?>">
    <label class="form-control-label" for="projectFolder">Projekt mappa</label>
    <input type="text" name="projectFolder" class="form-control <?php echo $error['projectFolder'] === false ? 'form-control-danger' : null; ?>" id="projectFolder" aria-describedby="projectFolder" placeholder="Adja meg a projektet tartalmazó mappa nevét">
    <small id="projectFolder" class="<?php echo $error['projectFolder'] === false ? 'form-control-feedback' : 'form-text text-muted'; ?>">Ettől az értéktől csak akkor térjen el ha az itt szereplő adat biztosan helytelen!</small>
  </div>

  <hr />
  <hr />

  <h5>Adatbázis elérés</h5>
  <div class="form-group <?php echo $error['host'] === false ? 'has-danger' : null; ?>">
    <label class="form-control-label" for="host">Host</label>
    <input type="text" name="host" class="form-control" <?php echo $error['host'] === false ? 'form-control-danger' : null; ?> id="host" aria-describedby="host" placeholder="Írja be a MySQL szerver elérését" value="localhost">
    <small id="host" class="<?php echo $error['host'] === false ? 'form-control-feedback' : 'form-text text-muted'; ?>">Adja meg az adatbázis hostját, ezáltalában "localhost" vagy "127.0.0.1"</small>
  </div>

  <div class="form-group <?php echo $error['port'] === false ? 'has-danger' : null; ?>">
    <label class="form-control-label" for="port">Port</label>
    <input type="number" name="port" class="form-control" <?php echo $error['port'] === false ? 'form-control-danger' : null; ?> id="port" aria-describedby="port" placeholder="Írja be a MySQL szerver portját" value="3306">
    <small id="port" class="<?php echo $error['port'] === false ? 'form-control-feedback' : 'form-text text-muted'; ?>">Ettől az értéktől csak akkor térjen el ha az itt szereplő adat biztosan helytelen!</small>
  </div>

  <div class="form-group <?php echo $error['database'] === false ? 'has-danger' : null; ?>">
    <label class="form-control-label" for="database">Database</label>
    <input type="text" name="database" class="form-control" <?php echo $error['database'] === false ? 'form-control-danger' : null; ?> id="database" aria-describedby="database" placeholder="Írja be az adatbázis nevét">
    <small id="database" class="<?php echo $error['database'] === false ? 'form-control-feedback' : 'form-text text-muted'; ?>">Adja meg a projekt adatbázisának nevét!</small>
  </div>

  <div class="form-group <?php echo $error['mysqlusername'] === false ? 'has-danger' : null; ?>">
    <label class="form-control-label" for="mysqlusername">Username</label>
    <input type="text" name="mysqlusername" class="form-control" <?php echo $error['mysqlusername'] === false ? 'form-control-danger' : null; ?> id="mysqlusername" aria-describedby="mysqlusername" placeholder="Írja be a MySQL szerver felhasználó nevét">
    <small id="mysqlusername" class="<?php echo $error['mysqlusername'] === false ? 'form-control-feedback' : 'form-text text-muted'; ?>">Adja meg az adatbázis eléréséhez tartozó felhasználó nevet.</small>
  </div>

  <div class="form-group <?php echo $error['mysqlpassword'] === false ? 'has-danger' : null; ?>">
    <label class="form-control-label" for="mysqlpassword">Password</label>
    <input type="text" name="mysqlpassword" class="form-control" <?php echo $error['mysqlpassword'] === false ? 'form-control-danger' : null; ?> id="mysqlpassword" aria-describedby="mysqlpassword" placeholder="Írja be a MySQL szerver jelszavát">
    <small id="mysqlpassword" class="<?php echo $error['mysqlpassword'] === false ? 'form-control-feedback' : 'form-text text-muted'; ?>">Adja meg az adatbázis eléréséhez tartozó felhasználónév jelszavát.</small>
  </div>
  <button type="submit" class="btn btn-primary">Telepítés</button>
</form>
