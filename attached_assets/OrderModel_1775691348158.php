<?php
require_once '../database/db.php';

class OrderModel {
    public function saveOrder($data) {
        $query = "INSERT INTO orders (product_id, customer_name, customer_email, quantity, total) 
                  VALUES ('{$data['product_id']}', '{$data['customer_name']}', '{$data['customer_email']}', {$data['quantity']}, {$data['total']})";
        return $conn->query($query);
    }
}
?>
