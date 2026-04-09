<?php
require_once '../models/ProductModel.php';

class ProductController {
    public function index() {
        $productModel = new ProductModel();
        $products = $productModel->getAllProducts();
        include('../views/home.php');
    }

    public function view($id) {
        $productModel = new ProductModel();
        $product = $productModel->getProductById($id);
        include('../views/product.php');
    }
}
?>
