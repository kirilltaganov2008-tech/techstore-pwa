<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8">
    <title>Тест формы</title>
    <link rel="stylesheet" href="css/style.css">
</head>
<body>

<header>
    <h1>TechStore</h1>
    <nav>
        <a href="index.html">Главная</a>
        <a href="catalog.html">Каталог</a>
        <a href="about.html">О нас</a>
        <a href="contacts.php">Контакты</a>
        <a href="todo/index.html">ToDo</a>
    </nav>
</header>

<main>
    <h2>Обратная связь</h2>

    <?php
    // Проверяем, была ли отправлена форма
    if ($_SERVER['REQUEST_METHOD'] === 'POST') {
        echo '<p style="color: green; font-weight: bold; font-size: 20px;">✅ ФОРМА БЫЛА ОТПРАВЛЕНА!</p>';
        echo '<p>Имя: ' . htmlspecialchars($_POST['user_name']) . '</p>';
        echo '<p>Email: ' . htmlspecialchars($_POST['user_email']) . '</p>';
        echo '<p>Сообщение: ' . htmlspecialchars($_POST['user_message']) . '</p>';
    } else {
        echo '<p style="color: blue;">Форма ещё не отправлена. Заполните и нажмите "Отправить".</p>';
    }
    ?>

    <form method="POST">
        <p>
            Имя<br>
            <input type="text" name="user_name" required>
        </p>
        <p>
            Email<br>
            <input type="email" name="user_email" required>
        </p>
        <p>
            Сообщение<br>
            <textarea name="user_message" rows="5" required></textarea>
        </p>
        <button type="submit">Отправить</button>
    </form>

</main>

<footer>
    <p>© 2026 TechStore</p>
</footer>

</body>
</html>