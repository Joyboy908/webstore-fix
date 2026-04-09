<?php require 'header.php'; ?>

<h1>Checkout</h1>

<form action="" method="post">
    <label for="customer_name">Nama:</label>
    <input type="text" name="customer_name" required>

    <label for="customer_email">Email:</label>
    <input type="email" name="customer_email" required>

    <label for="quantity">Jumlah:</label>
    <input type="number" name="quantity" required min="1">

    <button type="submit">Checkout</button>
</form>

<?php require 'footer.php'; ?>
