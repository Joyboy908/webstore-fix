<?php require 'config.php'; ?>
<?php session_start(); ?>

<?php if (isset($_GET['page'])): ?>
    <?php switch ($_GET['page']): 
        case 'home':
            $productController = new ProductController();
            $productController->index();
            break;
        case 'about':
            include('views/about.php');
            break;
        case 'product':
            if (isset($_GET['id'])) {
                $productController = new ProductController();
                $productController->view($_GET['id']);
            }
            break;
        case 'cart':
            include('views/cart.php');
            break;
        case 'checkout':
            if (isset($_GET['id']) && isset($_GET['price'])) {
                $_SESSION['cart'][] = [
                    'id' => $_GET['id'],
                    'name' => 'Product Name', // You can fetch this from the product model
                    'price' => $_GET['price']
                ];
            }
            $orderController = new OrderController();
            $orderController->checkout();
            break;
        default:
            include('views/home.php');
            break;
    endswitch; ?>
<?php else: ?>
    <?php $productController = new ProductController(); ?>
    <?php $productController->index(); ?>
<?php endif; ?>
