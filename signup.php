<?php
// ------------------ DATABASE CONNECTION ------------------
$servername = "localhost";  // Change if needed
$username = "root";         // MySQL username
$password = "";             // MySQL password
$dbname = "period_tracker"; // Database name

// Create connection
$conn = new mysqli($servername, $username, $password, $dbname);

// Check connection
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

// ------------------ SIGNUP FORM SUBMISSION ------------------
if ($_SERVER["REQUEST_METHOD"] == "POST") {

    // Collect and sanitize inputs
    $name = htmlspecialchars($_POST['signupName']);
    $email = htmlspecialchars($_POST['signupEmail']);
    $password = $_POST['signupPassword'];
    $age = $_POST['age'];
    $height = $_POST['height'];
    $weight = $_POST['weight'];
    $lastPeriodDate = $_POST['lastPeriodDate'];
    $cycleLength = $_POST['cycleLength'];
    $periodDuration = $_POST['periodDuration'];

    // Calculate BMI
    $heightInMeters = $height / 100;
    $bmi = $weight / ($heightInMeters * $heightInMeters);

    // Hash password securely
    $hashedPassword = password_hash($password, PASSWORD_BCRYPT);

    // Prepare SQL statement
    $sql = "INSERT INTO users (name, email, password, age, height, weight, last_period_date, cycle_length, period_duration, bmi)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";

    $stmt = $conn->prepare($sql);
    $stmt->bind_param("sssiddsiid", $name, $email, $hashedPassword, $age, $height, $weight, $lastPeriodDate, $cycleLength, $periodDuration, $bmi);

    if ($stmt->execute()) {
        echo "<script>alert('🎉 Account successfully created!'); window.location.href='login.php';</script>";
        exit;
    } else {
        echo "<script>alert('⚠️ Error: Email already exists or invalid data.');</script>";
    }

    $stmt->close();
}

$conn->close();
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Signup | Period Tracker</title>
    <link rel="stylesheet" href="style.css">
    <!-- <style>
         body {
            font-family: 'Poppins', sans-serif;
            background: linear-gradient(135deg, #ffe3ec, #ffd6d6);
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
            max-width: 500px;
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
        .form-row {
            display: flex;
            justify-content: space-between;
            gap: 15px;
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
        .info-box {
            font-size: 13px;
            color: #666;
            margin-top: 10px;
            background: #fff5f8;
            padding: 10px;
            border-radius: 10px;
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
    </style> */ -->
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
                        <h2>Create Account!</h2>
                        <p>Apni journey shuru karein</p>
                    </div>

                    
   

        <form id="signupForm" method="POST" action="">
            <div class="form-group">
                <label for="signupName">Aapka Naam *</label>
                <div class="input-wrapper">
                    <span class="input-icon">👤</span>
                    <input type="text" name="signupName" id="signupName" required placeholder="Apna naam enter karein">
                </div>
            </div>

            <div class="form-group">
                <label for="signupEmail">Email Address *</label>
                <div class="input-wrapper">
                    <span class="input-icon">📧</span>
                    <input type="email" name="signupEmail" id="signupEmail" required placeholder="your@email.com">
                </div>
            </div>

            <div class="form-group">
                <label for="signupPassword">Password *</label>
                <div class="input-wrapper">
                    <span class="input-icon">🔒</span>
                    <input type="password" name="signupPassword" id="signupPassword" required placeholder="Strong password banayein" minlength="6">
                </div>
            </div>

            <div class="form-row">
                <div class="form-group">
                    <label for="age">Umar *</label>
                    <div class="input-wrapper">
                        <span class="input-icon">🎂</span>
                        <input type="number" name="age" id="age" required placeholder="18" min="12" max="60">
                    </div>
                </div>

                <div class="form-group">
                    <label for="height">Height (cm) *</label>
                    <div class="input-wrapper">
                        <span class="input-icon">📏</span>
                        <input type="number" name="height" id="height" required placeholder="160" min="100" max="220">
                    </div>
                </div>
            </div>

            <div class="form-row">
                <div class="form-group">
                    <label for="weight">Weight (kg) *</label>
                    <div class="input-wrapper">
                        <span class="input-icon">⚖️</span>
                        <input type="number" name="weight" id="weight" required placeholder="55" min="30" max="200" step="0.1">
                    </div>
                </div>

                <div class="form-group">
                    <label for="lastPeriodDate">Aakhri Period *</label>
                    <div class="input-wrapper">
                        <span class="input-icon">📅</span>
                        <input type="date" name="lastPeriodDate" id="lastPeriodDate" required>
                    </div>
                </div>
            </div>

            <div class="form-row">
                <div class="form-group">
                    <label for="cycleLength">Cycle Length (Days) *</label>
                    <div class="input-wrapper">
                        <span class="input-icon">🔄</span>
                        <input type="number" name="cycleLength" id="cycleLength" required placeholder="28" min="21" max="35" value="28">
                    </div>
                </div>

                <div class="form-group">
                    <label for="periodDuration">Period Duration *</label>
                    <div class="input-wrapper">
                        <span class="input-icon">⏱️</span>
                        <input type="number" name="periodDuration" id="periodDuration" required placeholder="5" min="2" max="10" value="5">
                    </div>
                </div>
            </div>

            <button type="submit" class="btn-primary">Account Banayein 🚀</button>

            <div class="info-box">
                <p>🔒 Aapki privacy hamari priority hai</p>
                <p>📊 BMI calculation automatically hogi</p>
                <p>📥 Data ko Excel mein download kar sakte hain</p>
            </div>

            <div class="toggle-form">
                <p>Already have an account? <a href="login.php">Login karein</a></p>
            </div>
        </form>
    </div>
</body>
</html>
