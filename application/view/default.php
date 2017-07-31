<?php
  $title = isset($data['title']) ? $data['title'] : 'nincs';
?>
<html>
    <head>
      <title><?php echo $title; ?></title>
    </head>
    <body>
        <h1> Welcome! </h1>
        <hr/>
        <h2> Requested data: </h2>
    </body>
</html>
