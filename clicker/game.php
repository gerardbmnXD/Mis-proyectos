<?php
session_start();
require 'db.php';

if(!isset($_SESSION['user_id'])){
    header("Location: login.php");
    exit;
}

$user_id = $_SESSION['user_id'];

$stmt = $conn->prepare("SELECT clicks FROM usuarios WHERE id=?");
$stmt->bind_param("i", $user_id);
$stmt->execute();
$user = $stmt->get_result()->fetch_assoc();
$clicks = $user['clicks'] ?? 0;

$stmt2 = $conn->prepare("SELECT upgrade_name, count FROM upgrades_usuario WHERE user_id=?");
$stmt2->bind_param("i", $user_id);
$stmt2->execute();
$result = $stmt2->get_result();
$upgrades_user = [];
while($row = $result->fetch_assoc()){
    $upgrades_user[$row['upgrade_name']] = intval($row['count']);
}
?>
<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<title>🐾 Clicker Gatuno 🐾</title>
<link rel="stylesheet" href="estilo/style.css">
</head>
<body>
<h1>🐾 Clicker Gatuno 🐾</h1>

<div id="gameContainer">
  <div id="clickerWindow">
    <img id="cat" src="https://cdn-icons-png.flaticon.com/512/616/616408.png" alt="gato">
    <div id="counter">Michiclicks: 0</div>
    <div id="cps">CPS: 0</div>
  </div>

  <!-- 🏆 Leaderboard en el medio -->
  <div id="leaderboardWindow">
    <h2>🏆 Top Michiclickers 🏆</h2>
    <div id="leaderboard"></div>
  </div>

  <div id="shopWindow">
    <h2>🛒 Tienda de Mejoras 🛒</h2>
    <div id="upgrades"></div>
  </div>
</div>

<a href="logout.php">Cerrar sesión</a>

<audio id="meowSound" src="sonidos/click.mp3"></audio>

<!-- PASAR DATOS DE PHP A JS -->
<script>
window.PHP_CLICKS = <?php echo $clicks; ?>;
window.PHP_UPGRADES = <?php echo json_encode($upgrades_user); ?>;
</script>


<!-- PASAR DATOS DE PHP A JS -->
<script>
window.PHP_CLICKS = <?php echo $clicks; ?>;
window.PHP_UPGRADES = <?php echo json_encode($upgrades_user); ?>;
</script>



<script src="javascript/java.js"></script>
</body>
</html>