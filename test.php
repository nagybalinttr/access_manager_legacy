<?php

class obj
{
    // Will hold an instance of class Something
   public $prop;

    public function __construct()
    {
        $this->prop = new Something();
    }
}

class Something
{
    public $inner_property = 1234;

    public function method()
    {
        echo "I'm the method!";
    }
}

// Access the inner property
$obj = new obj;
echo $obj->prop->inner_property.'<br />';
// 1234

// Call the inner method
$obj->prop->method();
// I'm the method!
