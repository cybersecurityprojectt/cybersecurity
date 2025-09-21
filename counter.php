<?php
header('Content-Type: application/json');

// IP adresini al
$ip = $_SERVER['REMOTE_ADDR'];
$file = 'visitors.txt';

// Dosya yoksa oluştur
if (!file_exists($file)) {
    file_put_contents($file, json_encode(['count' => 0, 'ips' => []]));
}

// Verileri oku
$data = json_decode(file_get_contents($file), true);

// IP daha önce kaydedilmemişse sayacı artır ve IP'yi kaydet
if (!in_array($ip, $data['ips'])) {
    $data['count']++;
    $data['ips'][] = $ip;
    file_put_contents($file, json_encode($data));
}

// Güncel sayacı geri döndür
echo json_encode(['count' => $data['count']]);
?>