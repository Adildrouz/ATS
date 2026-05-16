<?php
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');
header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit;
}

$input = json_decode(file_get_contents('php://input'), true);

if (!$input || !isset($input['messages'])) {
    http_response_code(400);
    echo json_encode(['error' => 'Messages array is required']);
    exit;
}

$provider = $_GET['provider'] ?? 'openai';
$model = $input['model'] ?? ($provider === 'deepseek' ? 'deepseek-chat' : 'gpt-3.5-turbo');
$temperature = $input['temperature'] ?? 0.7;

$openai_key = getenv('OPENAI_API_KEY') ?: '';
$deepseek_key = getenv('DEEPSEEK_API_KEY') ?: '';

if ($provider === 'deepseek' && $deepseek_key === '') {
    http_response_code(500);
    echo json_encode(['error' => 'DEEPSEEK_API_KEY not configured on server']);
    exit;
}
if ($provider !== 'deepseek' && $openai_key === '') {
    http_response_code(500);
    echo json_encode(['error' => 'OPENAI_API_KEY not configured on server']);
    exit;
}

if ($provider === 'deepseek') {
    $url = 'https://api.deepseek.com/v1/chat/completions';
    $api_key = $deepseek_key;
} else {
    $url = 'https://api.openai.com/v1/chat/completions';
    $api_key = $openai_key;
}

$ch = curl_init($url);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_POST, true);
curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode([
    'model' => $model,
    'messages' => $input['messages'],
    'temperature' => $temperature,
]));
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    'Content-Type: application/json',
    'Authorization: Bearer ' . $api_key,
]);

$response = curl_exec($ch);
$http_code = curl_getinfo($ch, CURLINFO_HTTP_CODE);
$curl_error = curl_error($ch);
curl_close($ch);

if ($response === false) {
    http_response_code(500);
    echo json_encode(['error' => 'cURL error: ' . $curl_error]);
    exit;
}

http_response_code($http_code);
echo $response;
?>
