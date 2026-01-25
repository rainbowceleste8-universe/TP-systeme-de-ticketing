<?php
require_once 'vendor/autoload.php';
use PHPMailer\PHPMailer\PHPMailer;

header('Content-Type: text/html; charset=utf-8');
header("Access-Control-Allow-Origin: *");
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header("Access-Control-Allow-Headers: Content-Type, Authorization");

if($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

$token = $_SERVER['HTTP_AUTHORIZATION'];

if (!$token) {
    header('HTTP/1.1 401 Unauthorized');
    echo json_encode(['error' => 'Token manquant']);
    exit();
}

if ($token !== "nAcZyrqUkBTLslarANICZuiOG") {
    header('HTTP/1.1 403 Forbidden');
    echo json_encode(['error' => 'Token invalide']);
    exit();
}

// Connexion à la base de données 
$database = new mysqli('192.168.56.56', 'homestead', 'secret', 'TP_ticketing');
mysqli_set_charset($database, 'utf8mb4');

if ($database->connect_errno) {
    http_response_code(500);
    echo json_encode(['success' => false, 'error' => 'Erreur connexion BDD']);
    exit();
}
   
// Fonctions pour récupérer les noms via geo.api.gouv.fr 
function getNomRegion(string $codeRegion): string {
    $url = "https://geo.api.gouv.fr/regions/" . urlencode($codeRegion);
    $json = @file_get_contents($url);
    if (!$json) return $codeRegion;
    $data = json_decode($json, true);
    return $data['nom'] ?? $codeRegion;
}

function getNomDepartement(string $codeDep): string {
    $url = "https://geo.api.gouv.fr/departements/" . urlencode($codeDep);
    $json = @file_get_contents($url);
    if (!$json) return $codeDep;
    $data = json_decode($json, true);
    return $data['nom'] ?? $codeDep;
}

function getNomCommune(string $codeCommune): string {
    $url = "https://geo.api.gouv.fr/communes/" . urlencode($codeCommune);
    $json = @file_get_contents($url);
    if (!$json) return $codeCommune;
    $data = json_decode($json, true);
    return $data['nom'] ?? $codeCommune;
}

    //  POST : réception du formulaire 
if ($_SERVER['REQUEST_METHOD'] === 'POST') {

    // envoies un FormData, les données arrivent dans $_POST
    $nom         = trim($_POST['nom']        ?? '');
    $email       = trim($_POST['email']      ?? '');
    $sujet       = trim($_POST['sujet']      ?? '');
    $codeRegion  = trim($_POST['region']     ?? '');
    $codeDep     = trim($_POST['departement']?? '');
    $codeCommune = trim($_POST['commune']    ?? '');
    $message     = trim($_POST['message']    ?? '');

    if ($nom === '' || $email === '' || $sujet === '' || $codeRegion === '' || $codeDep === '' || $codeCommune === '' || $message === '') {
        http_response_code(400);
        echo json_encode(['success' => false, 'error' => 'Champs manquants']);
        exit();
    }

    // Récupérer les noms depuis les codes
    $nomRegion      = getNomRegion($codeRegion);
    $nomDepartement = getNomDepartement($codeDep);
    $nomCommune     = getNomCommune($codeCommune);

    // INSERT en BDD dans table demande 
    $stmt = $database->prepare("
        INSERT INTO demande (nom, email, sujet, region, departement, commune, message)
        VALUES (?, ?, ?, ?, ?, ?, ?)
    ");

    if (!$stmt) {
        http_response_code(500);
        echo json_encode(['success' => false, 'error' => 'Erreur prepare()']);
        exit();
    }

    $stmt->bind_param(
        "sssssss",
        $nom,
        $email,
        $sujet,
        $nomRegion,
        $nomDepartement,
        $nomCommune,
        $message
    );

    if (!$stmt->execute()) {
        http_response_code(500);
        echo json_encode(['success' => false, 'error' => 'Erreur insertion BDD']);
        $stmt->close();
        exit();
    }

    $stmt->close();


    // Mailpit
     $mailer = new PHPMailer();
     $mailer->CharSet = 'UTF-8';
     $mailer->Encoding = 'base64';
 
     // Configuration du SMTP (Comment)
     $mailer->Host = '192.168.56.56';
     $mailer->Port = 1025;
     $mailer->SMTPAuth = false;
     $mailer-> SMTPSecure = '';
 
 
     //Emetteur / Destinataire (A qui)
     $mailer->setFrom($email, $nom);
     $mailer->addAddress("contact@tickting.com");
 
     $mailer->Subject = $sujet;
     $mailer->Body = $nom . ", en provenance de " . $nomCommune ." dans le/la " . $nomDepartement ." (" . $nomRegion . ") vous a écrit ce message :\n\n" . $message;
     if($mailer->send()) {
     echo json_encode(array("success" => true));
     } else {
     echo json_encode(array("success" => false));
     }
 
     exit();
}

        
    // GET : liste des demandes
    if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    
        $demandes = $database->execute_query("SELECT * FROM demande ORDER BY id DESC")->fetch_all(MYSQLI_ASSOC);
    
        $arrayFinal = array(
            'success'  => true,
            'demandes' => $demandes,
        );
        echo json_encode($arrayFinal);
         exit(); 
    }

       
        
   

