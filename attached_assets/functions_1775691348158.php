<?php
function formatRupiah($angka) {
    $hasil_rupiah = "Rp. " . number_format($angka, 2, ',', '.');
    return $hasil_rupiah;
}

function isNumeric($string) {
    if (is_numeric($string)) {
        return true;
    } else {
        return false;
    }
}
?>
