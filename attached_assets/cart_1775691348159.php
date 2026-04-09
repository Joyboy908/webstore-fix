<?php require 'header.php'; ?>

<h1>Keranjang Belanja</h1>

<p><?= count($_SESSION['cart']) ?> item di keranjang.</p>

<?php foreach ($_SESSION['cart'] as $item) { ?>
    <div>
        <h2><?= $item['name'] ?></h2>
        <p>Rp. <?= formatRupiah($item['price']) ?></p>
        <a href="remove-from-cart.php?id=<?= $item['id'] ?>">Hapus dari keranjang</a>
    </div>
<?php } ?>

<a href="checkout.php">Lanjutkan ke checkout</a>

<?php require 'footer.php'; ?>
