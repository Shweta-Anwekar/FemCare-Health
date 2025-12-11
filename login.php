<?php
// ------------------ DATABASE CONNECTION ------------------
$servername = "localhost";
$username = "root";
$password = "";
$dbname = "period_tracker";

$conn = new mysqli($servername, $username, $password, $dbname);
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

session_start();

// ------------------ LOGIN FORM SUBMISSION ------------------
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $email = htmlspecialchars($_POST['email']);
    $password = $_POST['password'];

    $sql = "SELECT * FROM users WHERE email = ?";
    $stmt = $conn->prepare($sql);
    $stmt->bind_param("s", $email);
    $stmt->execute();
    $result = $stmt->get_result();

    if ($result->num_rows === 1) {
        $user = $result->fetch_assoc();
        if (password_verify($password, $user['password'])) {
            // Store full user in session
            $_SESSION['user'] = $user;
            header("Location: dashboard.php");
            exit;
        } else {
            $error = "Incorrect password!";
        }
    } else {
        $error = "Email not found!";
    }
}


$conn->close();
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Login | Period Tracker</title>
    <link rel="stylesheet" href="style.css">


    <!-- <style>
        body {
            font-family: 'Poppins', sans-serif;
            background: linear-gradient(135deg, #ffd6d6, #ffe3ec);
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 100vh;
            margin: 0;
        }
        .form-container {
            background: #fff;
            padding: 30px;
            border-radius: 20px;
            box-shadow: 0 8px 25px rgba(0,0,0,0.1);
            max-width: 400px;
            width: 100%;
        }
        h2 {
            text-align: center;
            color: #e75480;
            margin-bottom: 10px;
        }
        p {
            text-align: center;
            color: #555;
        }
        .form-group {
            margin-bottom: 15px;
        }
        label {
            font-weight: 600;
            display: block;
            margin-bottom: 5px;
        }
        .input-wrapper {
            position: relative;
        }
        .input-icon {
            position: absolute;
            left: 10px;
            top: 50%;
            transform: translateY(-50%);
        }
        input {
            width: 100%;
            padding: 10px 10px 10px 35px;
            border: 1px solid #ddd;
            border-radius: 10px;
            outline: none;
            font-size: 14px;
        }
        input:focus {
            border-color: #e75480;
        }
        .btn-primary {
            width: 100%;
            background-color: #e75480;
            color: white;
            border: none;
            padding: 12px;
            border-radius: 10px;
            font-size: 16px;
            cursor: pointer;
        }
        .btn-primary:hover {
            background-color: #d04470;
        }
        .toggle-form {
            text-align: center;
            margin-top: 15px;
        }
        .toggle-form a {
            color: #e75480;
            font-weight: 600;
            cursor: pointer;
        }
    </style> -->
</head>
<body>
<div id="loginPage" class="login-page">
        <div class="login-container">
            <div class="login-left">
                <div class="login-left-content">
                    <h1>🌸 FemCare</h1>
                    <p>Aapki Smart Period Companion - AI ke saath apni health ko samjhein aur manage karein</p>
                    
                    <div class="feature-list">
                        <div class="feature-item">
                            <div class="feature-icon">📅</div>
                            <div>Accurate Period Prediction</div>
                        </div>
                        <div class="feature-item">
                            <div class="feature-icon">🤖</div>
                            <div>AI-Powered Health Buddy</div>
                        </div>
                        <div class="feature-item">
                            <div class="feature-icon">⚖️</div>
                            <div>BMI Calculator & Health Insights</div>
                        </div>
                        <div class="feature-item">
                            <div class="feature-icon">📊</div>
                            <div>Excel Export & Analytics</div>
                        </div>
                    </div>
                </div>
            </div>




            <div class="login-right">
                <!-- Login Form -->
                <div id="loginFormContainer">
                    <div class="logo">
                        <div class="logo-icon">💕</div>
                        <h2>Welcome Back!</h2>
                        <p>Login karein apne account mein</p>
                    </div>

        <form method="POST" action="">
            <div class="form-group">
                <label for="email">Email Address *</label>
                <div class="input-wrapper">
                    <span class="input-icon">📧</span>
                    <input type="email" name="email" id="email" required placeholder="Enter your email">
                </div>
            </div>

            <div class="form-group">
                <label for="password">Password *</label>
                <div class="input-wrapper">
                    <span class="input-icon">🔒</span>
                    <input type="password" name="password" id="password" required placeholder="Enter your password">
                </div>
            </div>

            <button type="submit" class="btn-primary">Login 🚀</button>

            <div class="toggle-form">
                <p>Don’t have an account? <a href="signup.php">Sign up karein</a></p>
            </div>
        </form>
    </div>
</body>
</html>
