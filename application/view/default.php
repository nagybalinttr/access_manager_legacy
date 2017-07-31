<?php
if(!defined('RESTRICTED'))exit('No direct script access allowed!');
  $title = isset($data['title']) ? $data['title'] : null;
?>
<html>
    <head>
      <title><?php echo $title; ?></title>
    </head>
    <body>
        <h1> Welcome! </h1>
        <hr/>
        <h2> Requested data: </h2>
        <?php var_dump($data); ?>
    </body>
</html>
