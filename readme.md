**0. lépés**

*adatbázis létrehozása*
```
  A mellékelt adatok.sql file importálása a korábban már létrehozott MySQL adatbázisba.
```

**1. lépés**

*.htaccess file létrehozása*
```
  RewriteEngine On
  RewriteBase /

  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule ^(.*)$ index.php?/$1 [L,QSA]
```

**2. lépés**

*projekt mappa konfigurálása*
```
application/config/default.php
  $config['default'] = array(
    'site_root' => '/Applications/AMPPS/www/', //apache document root
    'site_subdir' => 'szakdolgozat', //projektet tartalmazo mappa
    'default_page' => 'homepage', //alapertelmezett oldal
    'sessionlifetime' => 7200 //masodpercben megadva
  );
```

**3. lépés**

*Adatbázis kapcsolat*
```
application/config/database.php
  $config['database'] = array(
    'host' => '127.0.0.1',
    'db' => 'szakdolgozat2018_v3',
    'port' => 3306,
    'username' => 'blinti',
    'password' => '1234',
    'charset' => 'utf8'
  );
```
