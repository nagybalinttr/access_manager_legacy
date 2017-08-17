<?php
  if (!defined('RESTRICTED')) {
      exit('No direct script access allowed!');
  }
  $title = isset($data['title']) ? $data['title'] : null;
?>
<html>
    <head>
      <title><?php echo $title; ?></title>
      <meta charset="utf-8" />
    </head>
    <body>
        <h1> Welcome! </h1>
        <hr/>
        <h2> Requested data: </h2>
        <?php var_dump($data); ?>
        <hr />
        Default url:<br />
        <?php echo htmlentities('?page=default&param1=p1&param2=p2'); ?>
    </body>
</html>
