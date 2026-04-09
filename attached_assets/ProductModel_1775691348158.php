<?php
require_once '../database/db.php';

class ProductModel {
    public function getAllProducts() {
        $query = "SELECT * FROM products";
        return $conn->query($query)->fetch_all(MYSQLI_ASSOC);
    }

    public function getProductById($id) {
        $query = "SELECT * FROM products WHERE id = '$id'";
        return $conn->query($query)->fetch_assoc();
    }
}
?>
