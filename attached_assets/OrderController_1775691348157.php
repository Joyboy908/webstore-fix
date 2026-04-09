<?php
require_once '../models/OrderModel.php';

class OrderController {
    public function checkout() {
        if ($_SERVER['REQUEST_METHOD'] == 'POST') {
            $customer_name = $_POST['customer_name'];
            $customer_email = $_POST['customer_email'];
            $quantity = $_POST['quantity'];

            $orderModel = new OrderModel();
            $product_id = $_GET['id']; // Assuming product id is passed via GET
            $total = $_GET['price'] * $quantity; // Assuming price is passed via GET

            if ($orderModel->saveOrder([
                'product_id' => $product_id,
                'customer_name' => $customer_name,
                'customer_email' => $customer_email,
                'quantity' => $quantity,
                'total' => $total
            ])) {
                echo "Order berhasil disimpan!";
            } else {
                echo "Gagal menyimpan order.";
            }
        }

        include('../views/checkout.php');
    }
}
?>
