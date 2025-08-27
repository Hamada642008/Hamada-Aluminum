<?php

$servername = 'localhost';
$user_name_db = 'root';
$pw = '';
$db_name = 'aluminume_worker';

$con = new mysqli($servername, $user_name_db, $pw, $db_name);

if ($_SERVER['REQUEST_METHOD']=='POST') {
    $username = htmlspecialchars($_POST['username1']);
    $email = htmlspecialchars($_POST['email']);
    $password = htmlspecialchars($_POST['password']);

    $sql = "INSERT INTO `users_login`(`user_name`, `email`, `passwords`) VALUES (?,?,?)";
    
    $stm = $con->prepare($sql);
    $stm -> bind_param("sss",$username, $email, $password);
    if ($stm ->execute()) {
        echo "
        <script>
            alert('تم تسجيل دخولك بنجاح')
            window.location='../index.html'
        </script>
        ";
        $stm->close();
    }
    
};
$con->close();



?>