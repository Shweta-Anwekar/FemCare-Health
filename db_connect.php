<?php
$servername = "localhost";  // or your server IP
$username = "root";         // your MySQL username
$password = "";             // your MySQL password
$dbname = "period_tracker"; // your database name

$conn = new mysqli($servername, $username, $password, $dbname);

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}
?>
