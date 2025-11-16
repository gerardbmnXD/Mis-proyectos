<?php
session_start();
require 'db.php';

if(isset($_POST['nombre']) && isset($_POST['email']) && isset($_POST['password'])){
    $nombre = $_POST['nombre'];
    $email = $_POST['email'];
    $password = $_POST['password'];

    // Verificar si el email ya existe
    $stmt = $conn->prepare("SELECT id FROM usuarios WHERE email=?");
    $stmt->bind_param("s",$email);
    $stmt->execute();
    $stmt->store_result();

    if($stmt->num_rows > 0){
        $error = "Este email ya está registrado";
    } else {
        $hashed = password_hash($password,PASSWORD_DEFAULT);
        $stmt = $conn->prepare("INSERT INTO usuarios(nombre,email,password) VALUES(?,?,?)");
        $stmt->bind_param("sss",$nombre,$email,$hashed);
        if($stmt->execute()){
            $_SESSION['user_id'] = $stmt->insert_id;
            header("Location: game.php");
            exit;
        } else {
            $error = "Error al registrar";
        }
    }
}
?>
<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<title>Registro Gatuno</title>
<link rel="stylesheet" href="estilo/style.css">
</head>
<body>
<h1>🐾 Registro Gatuno 🐾</h1>
<form method="POST">
    <input type="text" name="nombre" placeholder="Nombre" required><br><br>
    <input type="email" name="email" placeholder="Email" required><br><br>
    <input type="password" name="password" placeholder="Contraseña" required><br><br>
    <button type="submit">Registrar</button>
</form>
<p>¿Ya tienes cuenta? <a href="login.php">Inicia sesión aquí</a></p>
<?php if(isset($error)) echo "<p style='color:red;'>$error</p>"; ?>
</body>
</html>
