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

** HIBA KÓDOK**

*Login Controller*
```
101: Login Controller 33.
102: Login Controller 30.
```

*Registration Controller*
```
200: 55.
201: 48.
202: 51.
203: 44.
```

*Profile Controller*
```
311: 106
312: 103
313: 85

321: 172
322: 158
323: 154
324: 150
325: 146
326: 139
```

*Categories Controller*
```
431: 123
432: 120

441: 162
442: 159
443: 155

451: 224
452: 221

461: 266
462: 264
463: 261


```

*Password Controller*
```
511: 73.

521: 123
522: 120
523: 117

531: 166

541: 210
542: 207
543: 204

551: 244
```

*Search Controller*
```
```
