**1. lépés**

*.htaccess file létrehozása*
```
RewriteEngine On
RewriteBase /

RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^(.*)$ index.php?/$1 [L,QSA]

SetEnv machine local
SetEnv subdir szakdolgozat
```

**2. lépés**

*index.php konfigurálása*
```
define('SITE_ROOT', 'C:\Program Files (x86)\Ampps\www\szakdolgozat\application\/');
```

**3. lépés**

*Adatbázis kapcsolat*
