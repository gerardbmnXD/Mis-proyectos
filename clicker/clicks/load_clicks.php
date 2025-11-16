<?php
session_start();
require 'db.php';

if(!isset($_SESSION['user_id'])){
    echo json_encode(['status'=>'error']);
    exit;
}

$stmt = $pdo->prepare("SELECT clicks, nivel FROM users WHERE id = ?");
$stmt->execute([$_SESSION['user_id']]);
$data = $stmt->fetch(PDO::FETCH_ASSOC);

echo json_encode(['status'=>'success', 'clicks'=>$data['clicks'], 'nivel'=>$data['nivel']]);
?>
