<?php require 'header.php'; ?>

<h1>Halaman Utama</h1>

<p>Selamat datang di toko online kami.</p>

<?php foreach ($products as $product) { ?>
    <div>
        <h2><?= $product['name'] ?></h2>
        <p>Rp. <?= formatRupiah($product['price']) ?></p>
        <a href="product.php?id=<?= $product['id'] ?>">Lihat produk</a>
    </div>
<?php } ?>

<?php require 'footer.php'; ?>
