<?php require 'config.php'; ?>
<?php session_start(); ?>

<?php if (isset($_GET['id'])) {
    $product_id = $_GET['id'];
    foreach ($_SESSION['cart'] as $key => $item) {
        if ($item['id'] == $product_id) {
            unset($_SESSION['cart'][$key]);
            break;
        }
    }
} ?>

<?php header('Location: cart.php'); ?>
