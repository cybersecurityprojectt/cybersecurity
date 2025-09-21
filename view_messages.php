<!DOCTYPE html>
<html lang="tr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Gelen Mesajlar</title>
    <style>
        body { font-family: Arial, sans-serif; background-color: #f0f0f0; padding: 20px; }
        .container { max-width: 900px; margin: auto; background: white; padding: 20px; border-radius: 8px; box-shadow: 0 0 10px rgba(0,0,0,0.1); }
        table { width: 100%; border-collapse: collapse; margin-top: 20px; }
        th, td { border: 1px solid #ddd; padding: 12px; text-align: left; }
        th { background-color: #f2f2f2; }
        tr:nth-child(even) { background-color: #f9f9f9; }
        h1 { text-align: center; }
    </style>
</head>
<body>
    <div class="container">
        <h1>Gelen Mesajlar</h1>
        <?php
        $messagesFile = 'messages.json';
        if (file_exists($messagesFile) && filesize($messagesFile) > 0) {
            $messages = json_decode(file_get_contents($messagesFile), true);
            if ($messages) {
                echo '<table>';
                echo '<thead><tr><th>Tarih</th><th>Ad Soyad</th><th>E-posta</th><th>Mesaj</th></tr></thead>';
                echo '<tbody>';
                foreach ($messages as $msg) {
                    echo '<tr>';
                    echo '<td>' . htmlspecialchars($msg['date']) . '</td>';
                    echo '<td>' . htmlspecialchars($msg['name']) . '</td>';
                    echo '<td>' . htmlspecialchars($msg['email']) . '</td>';
                    echo '<td>' . nl2br(htmlspecialchars($msg['message'])) . '</td>';
                    echo '</tr>';
                }
                echo '</tbody>';
                echo '</table>';
            } else {
                echo '<p style="text-align: center;">Henüz mesaj yok.</p>';
            }
        } else {
            echo '<p style="text-align: center;">Henüz mesaj yok.</p>';
        }
        ?>
    </div>
</body>
</html>