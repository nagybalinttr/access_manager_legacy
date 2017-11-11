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

*projekt mappa configurálása konfigurálása*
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
