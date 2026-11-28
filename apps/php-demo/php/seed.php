<?php
// Run once when PHP boots: create the schema and a few rows (art = an illustration in /www/app/img/).
require __DIR__ . '/db.php';

db()->exec('CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    price REAL NOT NULL CHECK (price >= 0),
    stock INTEGER NOT NULL CHECK (stock >= 0),
    art TEXT NOT NULL DEFAULT \'coin\'
)');
if ((int) db()->query('SELECT COUNT(*) FROM products')->fetchColumn() === 0) {
    $insert = db()->prepare('INSERT INTO products (name, price, stock, art) VALUES (?, ?, ?, ?)');
    foreach ([
        ['Gold bar 1 oz', 2650.0, 12, 'gold-bar'],
        ['Silver bar 100 g', 112.0, 40, 'silver-bar'],
        ['18k gold ring', 640.0, 7, 'ring'],
        ['Diamond solitaire', 5400.0, 2, 'diamond'],
        ['Classic watch', 3200.0, 0, 'watch'],
        ['Pearl earrings', 340.0, 15, 'earrings'],
    ] as $row) {
        $insert->execute($row);
    }
}
