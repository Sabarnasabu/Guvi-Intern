<?php
require 'vendor/autoload.php'; // MongoDB PHP Library autoload file

$client = new MongoDB\Client("mongodb://localhost:27017");
$database = $client->selectDatabase('your_mongodb_database');
$mongoCollection = $database->selectCollection('users');
?>
