<?php require 'header.php'; ?>

<h1><?= $product['name'] ?></h1>

<p><?= $product['description'] ?></p>
<p>Rp. <?= formatRupiah($product['price']) ?></p>

<a href="cart.php?id=<?= $product['id'] ?>&price=<?= $product['price'] ?>">Tambah ke keranjang</a>

<?php require 'footer.php'; ?>
