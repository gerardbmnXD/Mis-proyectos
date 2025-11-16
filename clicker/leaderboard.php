<?php
require 'db.php';

$stmt = $conn->prepare("SELECT username, clicks FROM usuarios ORDER BY clicks DESC LIMIT 10");
$stmt->execute();
$result = $stmt->get_result();

$players = [];
while($row = $result->fetch_assoc()) {
    $players[] = $row;
}

header('Content-Type: application/json');
echo json_encode($players);
?>