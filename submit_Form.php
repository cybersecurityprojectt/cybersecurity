<?php
header('Content-Type: application/json');

// Mesajlar dosyasının yolu
$messagesFile = 'messages.json';

// Form verilerini al ve güvenlik için temizle
$name = isset($_POST['name']) ? htmlspecialchars(trim($_POST['name'])) : '';
$email = isset($_POST['email']) ? htmlspecialchars(trim($_POST['email'])) : '';
$message = isset($_POST['message']) ? htmlspecialchars(trim($_POST['message'])) : '';

// Boş mesajları kaydetme
if (empty($message)) {
    echo json_encode(['success' => false, 'message' => 'Lütfen bir mesaj yazın.']);
    exit;
}

// Yeni mesaj nesnesi oluştur
$newMessage = [
    'name' => $name,
    'email' => $email,
    'message' => $message,
    'date' => date('Y-m-d H:i:s')
];

// Mevcut mesajları dosyadan oku
$existingMessages = [];
if (file_exists($messagesFile)) {
    $fileContent = file_get_contents($messagesFile);
    if ($fileContent) {
        $existingMessages = json_decode($fileContent, true) ?: [];
    }
}

// Yeni mesajı dizinin başına ekle (en yeni mesaj en üstte olur)
array_unshift($existingMessages, $newMessage);

// Güncellenmiş mesajları dosyaya geri yaz
if (file_put_contents($messagesFile, json_encode($existingMessages, JSON_PRETTY_PRINT))) {
    echo json_encode(['success' => true, 'message' => 'Mesajınız başarıyla gönderildi!']);
} else {
    echo json_encode(['success' => false, 'message' => 'Bir hata oluştu, lütfen tekrar deneyin.']);
}
?>