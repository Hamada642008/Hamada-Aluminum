<?php 

$servername = 'localhost';
$user_name_db = 'root';
$pw = '';
$db_name = 'aluminume_worker';

$con = new mysqli($servername,$user_name_db,$pw,$db_name);

if ($_SERVER['REQUEST_METHOD']=='POST') {
    $name = htmlspecialchars($_POST['name']);
    $phone = htmlspecialchars($_POST['phone']);
    $address = htmlspecialchars($_POST['address']);
    $date = htmlspecialchars($_POST['date']);
    $message = htmlspecialchars($_POST['message']);

    $sql = 'INSERT INTO `reservations`(`name`, `phone`, `address`, `dates`, `message`) VALUES (?,?,?,?,?)';

    $stm = $con->prepare($sql);
    $stm -> bind_param('sssss',$name,$phone,$address,$date,$message);
    if ($stm->execute()) {
        echo "
        <script>
            alert('!تم ارسال طلبك بنجاح')
            window.location = '../index.html'
        </script>
        ";
    };
    $stm->close();
}
$con->close();

?>