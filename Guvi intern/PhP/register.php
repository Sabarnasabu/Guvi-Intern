<?php
header('Content-Type: application/json');

// Database connection details
$host = 'localhost';
$dbname = 'guvi_db';
$username = 'root';
$password = ''; // change if you have set a password

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8mb4", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch (PDOException $e) {
    echo json_encode(['success' => false, 'message' => 'Database connection failed']);
    exit;
}

// Retrieve and sanitize POST data
$fullName = filter_input(INPUT_POST, 'fullName', FILTER_SANITIZE_STRING);
$email = filter_input(INPUT_POST, 'email', FILTER_SANITIZE_EMAIL);
$password = $_POST['password'] ?? '';
$age = filter_input(INPUT_POST, 'age', FILTER_VALIDATE_INT);
$dob = filter_input(INPUT_POST, 'dob', FILTER_SANITIZE_STRING);
$contact = filter_input(INPUT_POST, 'contact', FILTER_SANITIZE_STRING);

// Basic validation
if (!$fullName || !$email || !$password || !$age || !$dob || !$contact) {
    echo json_encode(['success' => false, 'message' => 'Please fill all required fields']);
    exit;
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    echo json_encode(['success' => false, 'message' => 'Invalid email format']);
    exit;
}
if ($age < 1 || $age > 150) {
    echo json_encode(['success' => false, 'message' => 'Age must be between 1 and 150']);
    exit;
}

// Hash the password securely
$hashedPassword = password_hash($password, PASSWORD_DEFAULT);

try {
    // Check if email already exists
    $stmt = $pdo->prepare('SELECT id FROM users WHERE email = ?');
    $stmt->execute([$email]);
    if ($stmt->fetch()) {
        echo json_encode(['success' => false, 'message' => 'Email already registered']);
        exit;
    }

    // Insert new user
    $stmt = $pdo->prepare('INSERT INTO users (full_name, email, password, age, dob, contact) VALUES (?, ?, ?, ?, ?, ?)');
    $stmt->execute([$fullName, $email, $hashedPassword, $age, $dob, $contact]);

    echo json_encode(['success' => true]);
} catch (PDOException $e) {
    echo json_encode(['success' => false, 'message' => 'Registration failed: ' . $e->getMessage()]);
}
?>
