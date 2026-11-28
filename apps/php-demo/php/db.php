<?php
// One SQLite file in php-wasm's in-memory filesystem: it lives as long as the browser tab.
function db(): PDO
{
    static $pdo;
    return $pdo ??= new PDO('sqlite:/tmp/app.sqlite', options: [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    ]);
}
