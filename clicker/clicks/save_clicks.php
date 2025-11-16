<?php
session_start();
header('Content-Type: application/json'); // Siempre JSON
require 'db.php';

if(!isset($_SESSION['user_id'])){
    echo json_encode(['error'=>'No autorizado']);
    exit;
}
require 'db.php';


$user_id = $_SESSION['user_id'];

// Leer los datos JSON enviados
$data = json_decode(file_get_contents('php://input'), true);

if(!isset($data['clicks']) || !isset($data['upgrades'])){
    http_response_code(400);
    echo json_encode(['error' => 'Datos inválidos']);
    exit;
}

$clicks = intval($data['clicks']);
$upgrades = $data['upgrades'];

// Guardar clicks en usuarios
$stmt = $conn->prepare("UPDATE usuarios SET clicks=? WHERE id=?");
$stmt->bind_param("ii", $clicks, $user_id);
$stmt->execute();

// Guardar upgrades
foreach($upgrades as $name => $info){
    $count = intval($info['count']);

    // Primero ver si existe
    $stmt_check = $conn->prepare("SELECT COUNT(*) as total FROM upgrades_usuario WHERE user_id=? AND upgrade_name=?");
    $stmt_check->bind_param("is", $user_id, $name);
    $stmt_check->execute();
    $row = $stmt_check->get_result()->fetch_assoc();

    if($row['total'] > 0){
        // Actualizar
        $stmt_upd = $conn->prepare("UPDATE upgrades_usuario SET count=? WHERE user_id=? AND upgrade_name=?");
        $stmt_upd->bind_param("iis", $count, $user_id, $name);
        $stmt_upd->execute();
    } else {
        // Insertar
        $stmt_ins = $conn->prepare("INSERT INTO upgrades_usuario (user_id, upgrade_name, count) VALUES (?, ?, ?)");
        $stmt_ins->bind_param("isi", $user_id, $name, $count);
        $stmt_ins->execute();
    }
}

$input = file_get_contents('php://input');
$data = json_decode($input, true);

if(!$data){
    echo json_encode(['error'=>'JSON inválido', 'raw'=>$input]);
    exit;
}

$clicks = intval($data['clicks']);
$upgrades = $data['upgrades'] ?? [];

echo json_encode([
    'status'=>'ok',
    'clicks'=>$clicks,
    'upgrades'=>$upgrades
]);
exit;

echo json_encode(['status'=>'ok']);
?>