<?php
$host = 'localhost';        // tu servidor, normalmente localhost
$user = 'root';       // tu usuario de la base de datos
$pass = '';    // tu contraseña
$dbname = 'clicker_bd'; // <-- cambió de $db a $dbname para mayor claridad

// Crear conexión
$conn = new mysqli($host, $user, $pass, $dbname);

// Revisar si hay error
if ($conn->connect_error) {
    die("Error de conexión: " . $conn->connect_error);
}
?>