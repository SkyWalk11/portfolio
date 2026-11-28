<?php
// Front controller: the service worker forwards /demo/php/api/* and /demo/php/app/* here.
declare(strict_types=1);
require __DIR__ . '/db.php';

$base = rtrim(dirname($_SERVER['SCRIPT_NAME']), '/');
$path = substr(parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH) ?: '/', strlen($base));
$method = $_SERVER['REQUEST_METHOD'];

/** Illustrations mounted at /www/app/img/<art>.svg. */
const ART = ['gold-bar', 'silver-bar', 'coin', 'diamond', 'earrings', 'necklace', 'ring', 'bracelet', 'watch'];

function json(mixed $data, int $status = 200): never
{
    http_response_code($status);
    header('Content-Type: application/json');
    echo json_encode($data, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES);
    exit;
}

/** Validates a product body; every field is required on create, optional on update. */
function input(bool $partial): array
{
    $body = json_decode(file_get_contents('php://input') ?: '', true);
    if (!is_array($body)) json(['error' => 'Body must be a JSON object.'], 400);
    $errors = [];
    $out = [];
    if (array_key_exists('name', $body) || !$partial) {
        $name = trim((string) ($body['name'] ?? ''));
        if ($name === '' || mb_strlen($name) > 80) $errors['name'] = 'Name is required, at most 80 characters.';
        $out['name'] = $name;
    }
    if (array_key_exists('price', $body) || !$partial) {
        $price = $body['price'] ?? null;
        if (!is_numeric($price) || $price < 0) $errors['price'] = 'Price must be a number ≥ 0.';
        $out['price'] = (float) $price;
    }
    if (array_key_exists('stock', $body) || !$partial) {
        $stock = $body['stock'] ?? null;
        if (filter_var($stock, FILTER_VALIDATE_INT, ['options' => ['min_range' => 0]]) === false) $errors['stock'] = 'Stock must be a whole number ≥ 0.';
        $out['stock'] = (int) $stock;
    }
    if (array_key_exists('art', $body) || !$partial) {
        $art = $body['art'] ?? 'coin';
        if (!in_array($art, ART, true)) $errors['art'] = 'Art must be one of: ' . implode(', ', ART) . '.';
        $out['art'] = $art;
    }
    if ($errors) json(['error' => 'Validation failed.', 'fields' => $errors], 422);
    if (!$out) json(['error' => 'Nothing to update: send name, price or stock.'], 422);
    return $out;
}

function find(int $id): array
{
    $stmt = db()->prepare('SELECT * FROM products WHERE id = ?');
    $stmt->execute([$id]);
    return $stmt->fetch() ?: json(['error' => "Product $id not found."], 404);
}

if (preg_match('#^/api/products/?$#', $path)) {
    if ($method === 'GET') {
        $stmt = db()->prepare('SELECT * FROM products WHERE name LIKE ? ORDER BY id');
        $stmt->execute(['%' . ($_GET['q'] ?? '') . '%']);
        json($stmt->fetchAll());
    }
    if ($method === 'POST') {
        $p = input(partial: false);
        db()->prepare('INSERT INTO products (name, price, stock, art) VALUES (:name, :price, :stock, :art)')->execute($p);
        json(find((int) db()->lastInsertId()), 201);
    }
    header('Allow: GET, POST');
    json(['error' => "$method is not allowed on /api/products."], 405);
}

if (preg_match('#^/api/products/(\d+)/?$#', $path, $m)) {
    $id = (int) $m[1];
    find($id);
    if ($method === 'GET') json(find($id));
    if ($method === 'PUT' || $method === 'PATCH') {
        $p = input(partial: true);
        $set = implode(', ', array_map(fn ($k) => "$k = :$k", array_keys($p)));
        db()->prepare("UPDATE products SET $set WHERE id = :id")->execute($p + ['id' => $id]);
        json(find($id));
    }
    if ($method === 'DELETE') {
        db()->prepare('DELETE FROM products WHERE id = ?')->execute([$id]);
        http_response_code(204);
        exit;
    }
    header('Allow: GET, PUT, PATCH, DELETE');
    json(['error' => "$method is not allowed on /api/products/$id."], 405);
}

if (preg_match('#^/app/?$#', $path)) {
    require __DIR__ . '/app.php';
    exit;
}

json(['error' => "No route for $method $path."], 404);
