(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=`<?php
// Rendered by PHP on every request (shown in the host's iframe). The buttons call the JSON API
// with fetch(); both go service worker → php-wasm → this front controller. Styles are the shared
// kit, copied into php-wasm's filesystem next to this page (app/kit.css, app/tokens.css).
$products = db()->query('SELECT * FROM products ORDER BY id')->fetchAll();
$e = fn ($s) => htmlspecialchars((string) $s, ENT_QUOTES);
$value = array_sum(array_map(fn ($p) => $p['price'] * $p['stock'], $products));
$low = count(array_filter($products, fn ($p) => $p['stock'] < 5));
?>
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Products (rendered by PHP)</title>
<script>
  // Same origin as the host: follow its theme, also when it changes in the parent tab.
  const applyTheme = () => { try { const t = localStorage.getItem('pf-theme'); if (t === 'light' || t === 'dark') document.documentElement.dataset.theme = t; } catch (e) {} };
  applyTheme(); addEventListener('storage', applyTheme);
<\/script>
<link rel="stylesheet" href="tokens.css">
<link rel="stylesheet" href="kit.css">
<style>
  body { padding: 20px; background: transparent; }
  .head { display: flex; flex-wrap: wrap; align-items: end; justify-content: space-between; gap: 12px; margin-bottom: 16px; }
  .head p { margin: 4px 0 0; }
  .stats { display: flex; flex-wrap: wrap; gap: 8px; }
  .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 16px; margin: 0; padding: 0; list-style: none; }
  .product { display: grid; gap: 8px; padding: 12px; transition: transform .2s ease-out, box-shadow .2s ease-out; }
  .product:hover { transform: translateY(-3px); }
  .art { display: grid; place-items: center; aspect-ratio: 4 / 3; border-radius: 10px; background: var(--pf-bg); }
  .art img { width: 56%; height: auto; }
  .row { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
  .name { font-weight: 700; }
  .price { font: 700 1.05rem var(--pf-font-sans); font-variant-numeric: tabular-nums; }
  .actions { display: flex; gap: 6px; }
  .actions .pf-btn { flex: 1; min-height: 36px; padding: 4px 8px; font-size: .85rem; }
  form.add { display: grid; grid-template-columns: 2fr 1fr 1fr 1fr auto; gap: 8px; margin-top: 20px; }
  @media (max-width: 640px) { form.add { grid-template-columns: 1fr 1fr; } }
  #err:empty { display: none; }
  #err { margin: 12px 0 0; }
  .new { animation: pop .35s ease-out; }
  @keyframes pop { from { transform: scale(.96); opacity: .4; } }
</style>
</head>
<body>
<div class="head">
  <div>
    <strong class="pf-card__title">Products</strong>
    <p class="pf-muted pf-small">Rendered by <code>app.php</code> at <?= $e(date('H:i:s')) ?> · PHP <?= $e(PHP_VERSION) ?> · SQLite via PDO</p>
  </div>
  <div class="stats">
    <span class="pf-badge pf-badge--info"><?= count($products) ?> products</span>
    <span class="pf-badge pf-badge--success">$<?= $e(number_format($value)) ?> in stock</span>
    <span class="pf-badge pf-badge--warning"><?= $low ?> low stock</span>
  </div>
</div>

<?php if (!$products): ?>
  <div class="pf-card pf-empty">No products left — add one below.</div>
<?php endif ?>
<ul class="grid">
  <?php foreach ($products as $p): ?>
    <?php $tone = $p['stock'] == 0 ? 'danger' : ($p['stock'] < 5 ? 'warning' : 'success'); ?>
    <li class="pf-card product" data-id="<?= $e($p['id']) ?>">
      <div class="art"><img src="img/<?= $e($p['art']) ?>.svg" alt="" width="96" height="96"></div>
      <div class="row">
        <span class="name"><?= $e($p['name']) ?></span>
        <span class="pf-muted pf-small">#<?= $e($p['id']) ?></span>
      </div>
      <div class="row">
        <span class="price">$<?= $e(number_format((float) $p['price'], 2)) ?></span>
        <span class="pf-badge pf-badge--<?= $tone ?>"><?= $p['stock'] == 0 ? 'Out of stock' : $e($p['stock']) . ' in stock' ?></span>
      </div>
      <div class="actions">
        <button type="button" class="pf-btn" data-stock="<?= $e($p['id']) ?>,<?= $e($p['stock'] + 1) ?>" aria-label="Add one to stock of <?= $e($p['name']) ?>">+1 stock</button>
        <button type="button" class="pf-btn pf-btn--ghost" data-del="<?= $e($p['id']) ?>" aria-label="Delete <?= $e($p['name']) ?>">Delete</button>
      </div>
    </li>
  <?php endforeach ?>
</ul>

<form id="add" class="add" aria-label="Add a product">
  <label class="pf-sr-only" for="name">Name</label><input class="pf-input" id="name" name="name" placeholder="Product name" maxlength="80">
  <label class="pf-sr-only" for="price">Price</label><input class="pf-input" id="price" name="price" placeholder="Price" inputmode="decimal">
  <label class="pf-sr-only" for="stock">Stock</label><input class="pf-input" id="stock" name="stock" placeholder="Stock" inputmode="numeric">
  <label class="pf-sr-only" for="art">Picture</label>
  <select class="pf-select" id="art" name="art">
    <?php foreach (ART as $a): ?><option><?= $e($a) ?></option><?php endforeach ?>
  </select>
  <button type="submit" class="pf-btn pf-btn--primary">Add product</button>
</form>
<p id="err" class="pf-badge pf-badge--danger" role="alert"></p>

<script>
const api = (path, method, body) =>
  fetch('../api/products' + path, { method, headers: { 'content-type': 'application/json' }, body: body && JSON.stringify(body) })
    .then(async (r) => {
      if (r.ok) {
        const json = r.status === 204 ? null : await r.json();
        sessionStorage.setItem('pf-new', json?.id ?? '');
        return location.reload();
      }
      const j = await r.json();
      document.getElementById('err').textContent = j.error + (j.fields ? ' ' + Object.values(j.fields).join(' ') : '');
    });
document.addEventListener('click', (ev) => {
  const b = ev.target.closest('button[data-stock],button[data-del]');
  if (!b) return;
  if (b.dataset.del) api('/' + b.dataset.del, 'DELETE');
  else { const [id, stock] = b.dataset.stock.split(','); api('/' + id, 'PATCH', { stock: Number(stock) }); }
});
document.getElementById('add').addEventListener('submit', (ev) => {
  ev.preventDefault();
  const f = new FormData(ev.target);
  api('', 'POST', { name: f.get('name'), price: f.get('price'), stock: f.get('stock'), art: f.get('art') });
});
// Highlight the card the last request changed (after the reload re-rendered the page in PHP).
const last = sessionStorage.getItem('pf-new');
if (last) document.querySelector(\`[data-id="\${last}"]\`)?.classList.add('new');
sessionStorage.removeItem('pf-new');
<\/script>
</body>
</html>
`,t=`<?php
// One SQLite file in php-wasm's in-memory filesystem: it lives as long as the browser tab.
function db(): PDO
{
    static $pdo;
    return $pdo ??= new PDO('sqlite:/tmp/app.sqlite', options: [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    ]);
}
`,n=`<?php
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

if (preg_match('#^/api/products/(\\d+)/?$#', $path, $m)) {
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
`,r=`<?php
// Run once when PHP boots: create the schema and a few rows (art = an illustration in /www/app/img/).
require __DIR__ . '/db.php';

db()->exec('CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    price REAL NOT NULL CHECK (price >= 0),
    stock INTEGER NOT NULL CHECK (stock >= 0),
    art TEXT NOT NULL DEFAULT \\'coin\\'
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
`,i=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" role="img" aria-label="Bracelet">
  <ellipse cx="32" cy="54" rx="20" ry="3" fill="#000" opacity=".12"/>
  <ellipse cx="32" cy="34" rx="22" ry="13" fill="none" stroke="#b45309" stroke-width="7"/>
  <ellipse cx="32" cy="32" rx="22" ry="13" fill="none" stroke="#f59e0b" stroke-width="5"/>
  <g fill="#fde68a" stroke="#d97706" stroke-width="1"><circle cx="32" cy="45" r="3"/><circle cx="20" cy="42" r="2.6"/><circle cx="44" cy="42" r="2.6"/><circle cx="12" cy="35" r="2.2"/><circle cx="52" cy="35" r="2.2"/></g>
</svg>
`,a=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" role="img" aria-label="Coin">
  <defs><linearGradient id="cn-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fde68a"/><stop offset="1" stop-color="#d97706"/></linearGradient></defs>
  <ellipse cx="32" cy="54" rx="18" ry="3" fill="#000" opacity=".12"/>
  <circle cx="32" cy="30" r="21" fill="#b45309"/>
  <circle cx="32" cy="28" r="21" fill="url(#cn-g)"/>
  <circle cx="32" cy="28" r="15.5" fill="none" stroke="#92400e" stroke-width="1.5" opacity=".6"/>
  <path d="M25 34V22l7 6 7-6v12" fill="none" stroke="#92400e" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
`,o=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" role="img" aria-label="Diamond">
  <ellipse cx="32" cy="55" rx="16" ry="3" fill="#000" opacity=".12"/>
  <path d="M8 24 19 11h26l11 13-24 28z" fill="#7dd3fc"/>
  <path d="M8 24h48L32 52z" fill="#38bdf8"/>
  <path d="m19 11 5 13 8-13 8 13 5-13" fill="none" stroke="#e0f2fe" stroke-width="1.4" stroke-linejoin="round"/>
  <path d="M8 24h48M24 24l8 28 8-28" fill="none" stroke="#0284c7" stroke-width="1.4" stroke-linejoin="round"/>
  <path d="M22 15 27 13" stroke="#fff" stroke-width="2" stroke-linecap="round"/>
</svg>
`,s=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" role="img" aria-label="Earrings">
  <g fill="none" stroke="#d97706" stroke-width="2.2" stroke-linecap="round"><path d="M20 8c-4 0-4 7 0 7M44 8c-4 0-4 7 0 7"/><path d="M20 15v8M44 15v8"/></g>
  <g stroke="#94a3b8" stroke-width="1"><circle cx="20" cy="36" r="11" fill="#f8fafc"/><circle cx="44" cy="36" r="11" fill="#f8fafc"/></g>
  <g fill="#fff"><circle cx="16" cy="32" r="3"/><circle cx="40" cy="32" r="3"/></g>
  <g fill="#e2e8f0"><path d="M20 47a11 11 0 0 0 11-11 9 9 0 0 1-11 9z"/><path d="M44 47a11 11 0 0 0 11-11 9 9 0 0 1-11 9z"/></g>
</svg>
`,c=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" role="img" aria-label="Gold bar">
  <defs><linearGradient id="gb-top" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fef3c7"/><stop offset="1" stop-color="#f59e0b"/></linearGradient><linearGradient id="gb-side" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f59e0b"/><stop offset="1" stop-color="#b45309"/></linearGradient></defs>
  <ellipse cx="32" cy="50" rx="26" ry="4" fill="#000" opacity=".12"/>
  <path d="M10 44 18 26h28l8 18z" fill="url(#gb-side)"/>
  <path d="M18 26h28l-4 7H22z" fill="url(#gb-top)"/>
  <path d="M10 44h44v4H10z" fill="#92400e"/>
  <text x="32" y="41" text-anchor="middle" font-family="ui-sans-serif,system-ui,sans-serif" font-size="6" font-weight="700" fill="#78350f">999.9</text>
</svg>
`,l=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 200" preserveAspectRatio="xMidYMid slice" role="img" aria-label="City skyline">
  <defs>
    <linearGradient id="hs-sky" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1e3a8a"/><stop offset=".6" stop-color="#2563eb"/><stop offset="1" stop-color="#93c5fd"/></linearGradient>
    <pattern id="hs-win" width="10" height="12" patternUnits="userSpaceOnUse"><rect x="2" y="2" width="5" height="6" rx="1" fill="#bfdbfe" opacity=".7"/></pattern>
    <pattern id="hs-win2" width="8" height="10" patternUnits="userSpaceOnUse"><rect x="2" y="2" width="4" height="5" fill="#dbeafe" opacity=".45"/></pattern>
  </defs>
  <rect width="640" height="200" fill="url(#hs-sky)"/>
  <circle cx="520" cy="46" r="26" fill="#fde68a" opacity=".55"/>
  <g fill="#1e40af" opacity=".55"><rect x="250" y="88" width="40" height="112"/><rect x="300" y="64" width="34" height="136"/><rect x="560" y="96" width="44" height="104"/><rect x="606" y="120" width="34" height="80"/></g>
  <g fill="#172554">
    <rect x="340" y="40" width="58" height="160"/><rect x="404" y="78" width="46" height="122"/><rect x="456" y="24" width="52" height="176"/><rect x="514" y="70" width="40" height="130"/>
    <path d="M366 40V24h6v16zM480 24V8h4v16z"/>
  </g>
  <g fill="url(#hs-win)"><rect x="344" y="48" width="50" height="148"/><rect x="460" y="32" width="44" height="164"/></g>
  <g fill="url(#hs-win2)"><rect x="406" y="84" width="42" height="112"/><rect x="516" y="76" width="36" height="120"/></g>
  <path d="M0 192h640v8H0z" fill="#0f172a" opacity=".6"/>
</svg>
`,u=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" role="img" aria-label="Necklace">
  <path d="M10 8c0 18 10 30 22 30S54 26 54 8" fill="none" stroke="#d97706" stroke-width="2.4" stroke-dasharray="1 3.2" stroke-linecap="round"/>
  <path d="M10 8c0 18 10 30 22 30S54 26 54 8" fill="none" stroke="#f59e0b" stroke-width="1"/>
  <path d="M32 38v3" stroke="#d97706" stroke-width="2"/>
  <path d="M25 47 29 41h6l4 6-7 10z" fill="#f472b6" stroke="#be185d" stroke-width="1.2" stroke-linejoin="round"/>
  <path d="M25 47h14" stroke="#be185d" stroke-width="1.2"/>
  <path d="M29 44h2" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>
</svg>
`,d=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" role="img" aria-label="Ring">
  <ellipse cx="32" cy="57" rx="16" ry="3" fill="#000" opacity=".12"/>
  <circle cx="32" cy="37" r="16" fill="none" stroke="#b45309" stroke-width="7"/>
  <circle cx="32" cy="36" r="16" fill="none" stroke="#f59e0b" stroke-width="5"/>
  <path d="M32 36a16 16 0 0 1 11-15" fill="none" stroke="#fde68a" stroke-width="2" stroke-linecap="round"/>
  <path d="M24 14 28 8h8l4 6-8 9z" fill="#7dd3fc" stroke="#0284c7" stroke-width="1.2" stroke-linejoin="round"/>
  <path d="M24 14h16" stroke="#0284c7" stroke-width="1.2"/>
</svg>
`,f=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" role="img" aria-label="Silver bar">
  <defs><linearGradient id="sb-top" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f8fafc"/><stop offset="1" stop-color="#cbd5e1"/></linearGradient><linearGradient id="sb-side" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cbd5e1"/><stop offset="1" stop-color="#64748b"/></linearGradient></defs>
  <ellipse cx="32" cy="50" rx="26" ry="4" fill="#000" opacity=".12"/>
  <path d="M10 44 18 26h28l8 18z" fill="url(#sb-side)"/>
  <path d="M18 26h28l-4 7H22z" fill="url(#sb-top)"/>
  <path d="M10 44h44v4H10z" fill="#475569"/>
  <text x="32" y="41" text-anchor="middle" font-family="ui-sans-serif,system-ui,sans-serif" font-size="6" font-weight="700" fill="#334155">99.9</text>
</svg>
`,p=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" role="img" aria-label="Watch">
  <path d="M24 4h16l-2 14H26zM26 46h12l2 14H24z" fill="#92400e"/>
  <circle cx="32" cy="32" r="17" fill="#d97706"/>
  <circle cx="32" cy="32" r="13.5" fill="#fffbeb"/>
  <g stroke="#78350f" stroke-linecap="round"><path d="M32 21v2M32 41v2M21 32h2M41 32h2" stroke-width="1.6"/><path d="M32 32v-7M32 32l5 3" stroke-width="2"/></g>
  <circle cx="32" cy="32" r="1.6" fill="#78350f"/>
  <rect x="49" y="29.5" width="3" height="5" rx="1" fill="#b45309"/>
</svg>
`,m=`pf-theme`,h=`pf:theme`;function g(){try{let e=localStorage.getItem(m);return e===`light`||e===`dark`?e:null}catch{return null}}function _(){return g()??`dark`}function v(e){document.documentElement.dataset.theme=e,window.dispatchEvent(new CustomEvent(h,{detail:e}))}function y(e){try{localStorage.setItem(m,e)}catch{}v(e)}var b=!1;function x(){b||(b=!0,v(_()),window.addEventListener(`storage`,e=>{e.key===`pf-theme`&&v(_())}))}async function S(e=`/`){try{let t=await fetch(`${e}build-info.json`,{cache:`no-cache`});return t.ok?await t.json():null}catch{return null}}var C=`
:host { display: block; position: sticky; top: 0; z-index: 1000; font: 14px/1.4 var(--pf-font-sans);
  background: var(--pf-surface); color: var(--pf-text); border-bottom: 1px solid var(--pf-border); }
/* One fixed-height row at every width (the badge truncates instead of wrapping), so the height
   reserved in tokens.css before this element is defined is exact: no layout shift. */
nav { display: flex; align-items: center; gap: var(--pf-space-3); height: var(--pf-bar-height);
  padding: 0 var(--pf-space-4); white-space: nowrap; }
a { color: var(--pf-accent); text-decoration: none; font-weight: 600; flex: none; }
a:hover { text-decoration: underline; }
.badge { margin-inline-start: auto; display: inline-flex; align-items: center; gap: var(--pf-space-2);
  color: var(--pf-muted); font-size: 13px; min-width: 0; }
.badge > span:last-child { overflow: hidden; text-overflow: ellipsis; }
.dot { width: 8px; height: 8px; border-radius: 50%; background: var(--pf-ok); flex: none; }
code { font-family: var(--pf-font-mono); font-size: 12px; }
button { font: inherit; color: inherit; background: transparent; border: 1px solid var(--pf-border);
  border-radius: var(--pf-radius-sm); padding: 2px 10px; cursor: pointer; flex: none; }
a:focus-visible, button:focus-visible { outline: 2px solid var(--pf-accent); outline-offset: 2px; }
@media (max-width: 480px) { .short-hide { display: none; } }
`,w=e=>location.hostname===`localhost`&&/^310[1-9]$/.test(location.port)?`http://localhost:3100/`:e,ee=class extends HTMLElement{static observedAttributes=[`stack`,`version`,`home`];#e=this.attachShadow({mode:`open`});#t=()=>this.#a();connectedCallback(){x(),this.#r(),window.addEventListener(h,this.#t),S(this.#n).then(e=>{let t=this.#e.querySelector(`.build`);t&&e&&(t.textContent=` · ${e.sha.slice(0,7)} · ${e.time.slice(0,10)}`),this.#i()})}disconnectedCallback(){window.removeEventListener(h,this.#t)}attributeChangedCallback(){this.isConnected&&this.#r()}get#n(){return this.getAttribute(`home`)??`/`}#r(){let e=this.getAttribute(`stack`)??``,t=this.getAttribute(`version`);this.#e.innerHTML=`<style>${C}</style>
      <nav aria-label="Demo">
        <a href="${encodeURI(w(this.#n))}">← Back to portfolio</a>
        <span class="badge" role="status"><span class="dot" aria-hidden="true"></span>
          <span>Running on: <strong></strong><span class="short-hide"> · in your browser</span><code class="build"></code></span></span>
        <button type="button"></button>
      </nav>`;let n=this.#e.querySelector(`strong`);n&&(n.textContent=t?`${e} ${t}`:e),this.#i(),this.#e.querySelector(`button`)?.addEventListener(`click`,()=>y(_()===`dark`?`light`:`dark`)),this.#a()}#i(){let e=this.#e.querySelector(`.badge`);e&&(e.title=(e.textContent??``).replace(/\s+/g,` `).trim())}#a(){let e=this.#e.querySelector(`button`);if(!e)return;let t=_()===`dark`;e.textContent=t?`Light`:`Dark`,e.setAttribute(`aria-label`,`Switch to ${t?`light`:`dark`} theme`)}};customElements.get(`pf-demo-bar`)||customElements.define(`pf-demo-bar`,ee);var te=`/portfolio/demo/php/assets/icons-DmLODSyx.svg`,ne=`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2048%2048'%20role='img'%20aria-label='Mekong%20Trading'%3e%3cpath%20d='M24%203%2042%2013.5v21L24%2045%206%2034.5v-21z'%20fill='%232563eb'/%3e%3cpath%20d='M24%203%2042%2013.5%2024%2024%206%2013.5z'%20fill='%2360a5fa'/%3e%3cpath%20d='M24%2024v21l18-10.5v-21z'%20fill='%231d4ed8'/%3e%3cpath%20d='M15%2032V20l9%207%209-7v12'%20fill='none'%20stroke='%23fff'%20stroke-width='3'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/svg%3e`,T=`/* Shared design tokens. Every app imports this once. Theme = data-theme on <html>. */
:root {
  --pf-font-sans: ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
  --pf-font-mono: ui-monospace, 'SF Mono', Menlo, Consolas, monospace;
  --pf-radius: 10px;
  --pf-radius-sm: 6px;
  --pf-space-1: 4px;
  --pf-space-2: 8px;
  --pf-space-3: 12px;
  --pf-space-4: 16px;
  --pf-space-6: 24px;
  --pf-space-8: 32px;
  --pf-bar-height: 44px;

  --pf-bg: #f8fafc;
  --pf-surface: #ffffff;
  --pf-text: #0f172a;
  --pf-muted: #475569;
  --pf-border: #e2e8f0;
  --pf-accent: #0369a1;
  --pf-accent-contrast: #ffffff;
  --pf-ok: #15803d;
  --pf-warn: #b45309;
  /* App-shell + status tokens (used by @pf/ui-kit). */
  --pf-sidebar-bg: #0f1d3a;
  --pf-sidebar-text: #c7d2e4;
  --pf-sidebar-muted: #8ea0bd;
  --pf-sidebar-active: #2563eb;
  --pf-primary: #2563eb;
  /* filled backgrounds behind white text (buttons, tips): ≥ 4.5:1 in both themes */
  --pf-primary-fill: #2563eb;
  --pf-primary-contrast: #ffffff;
  --pf-success: #15803d;
  --pf-success-soft: #dcfce7;
  --pf-warning: #b45309;
  --pf-warning-soft: #fef3c7;
  --pf-danger: #b91c1c;
  --pf-danger-soft: #fee2e2;
  --pf-info: #1d4ed8;
  --pf-info-soft: #dbeafe;
  --pf-violet: #7c3aed;
  --pf-violet-soft: #ede9fe;
  --pf-shadow-card: 0 1px 2px rgb(15 23 42 / 6%), 0 4px 16px rgb(15 23 42 / 6%);
  color-scheme: light;
}

@media (prefers-color-scheme: dark) {
  :root:not([data-theme='light']) {
    --pf-bg: #0b1120;
    --pf-surface: #131c2e;
    --pf-text: #e2e8f0;
    --pf-muted: #94a3b8;
    --pf-border: #1e293b;
    --pf-accent: #38bdf8;
    --pf-accent-contrast: #0b1120;
    --pf-ok: #4ade80;
    --pf-warn: #fbbf24;
    --pf-sidebar-bg: #0a1426;
    --pf-sidebar-text: #c7d2e4;
    --pf-sidebar-muted: #7f90ad;
    --pf-sidebar-active: #2563eb;
    --pf-primary: #3b82f6;
    --pf-primary-fill: #2563eb;
    --pf-primary-contrast: #ffffff;
    --pf-success: #4ade80;
    --pf-success-soft: rgb(74 222 128 / 14%);
    --pf-warning: #fbbf24;
    --pf-warning-soft: rgb(251 191 36 / 14%);
    --pf-danger: #f87171;
    --pf-danger-soft: rgb(248 113 113 / 14%);
    --pf-info: #60a5fa;
    --pf-info-soft: rgb(96 165 250 / 14%);
    --pf-violet: #a78bfa;
    --pf-violet-soft: rgb(167 139 250 / 14%);
    --pf-shadow-card: 0 1px 2px rgb(0 0 0 / 30%), 0 4px 16px rgb(0 0 0 / 25%);
    color-scheme: dark;
  }
}

:root[data-theme='dark'] {
  --pf-bg: #0b1120;
  --pf-surface: #131c2e;
  --pf-text: #e2e8f0;
  --pf-muted: #94a3b8;
  --pf-border: #1e293b;
  --pf-accent: #38bdf8;
  --pf-accent-contrast: #0b1120;
  --pf-ok: #4ade80;
  --pf-warn: #fbbf24;
  --pf-sidebar-bg: #0a1426;
  --pf-sidebar-text: #c7d2e4;
  --pf-sidebar-muted: #7f90ad;
  --pf-sidebar-active: #2563eb;
  --pf-primary: #3b82f6;
  --pf-primary-fill: #2563eb;
  --pf-primary-contrast: #ffffff;
  --pf-success: #4ade80;
  --pf-success-soft: rgb(74 222 128 / 14%);
  --pf-warning: #fbbf24;
  --pf-warning-soft: rgb(251 191 36 / 14%);
  --pf-danger: #f87171;
  --pf-danger-soft: rgb(248 113 113 / 14%);
  --pf-info: #60a5fa;
  --pf-info-soft: rgb(96 165 250 / 14%);
  --pf-violet: #a78bfa;
  --pf-violet-soft: rgb(167 139 250 / 14%);
  --pf-shadow-card: 0 1px 2px rgb(0 0 0 / 30%), 0 4px 16px rgb(0 0 0 / 25%);
  color-scheme: dark;
}

/* Reserve the shared top bar's height before its script defines it, so prerendered pages
   don't shift down when it appears (bar height + 1px bottom border). */
pf-demo-bar:not(:defined) {
  display: block;
  height: calc(var(--pf-bar-height) + 1px);
}
`,E=`/*
 * @pf/ui-kit — framework-free app styles shared by every demo. Needs @pf/ui-tokens loaded first.
 * Markup contract (any framework):
 *   <pf-demo-bar>…</pf-demo-bar>
 *   <div class="pf-app" data-nav-open?>
 *     <aside class="pf-sidebar">…</aside> <div class="pf-scrim"></div>
 *     <div class="pf-main"><header class="pf-topbar">…</header><main class="pf-content">…</main></div>
 *   </div>
 * Icons: <svg class="pf-icon" aria-hidden="true"><use href="<icons.svg url>#name"/></svg>
 */

/* ---------- base ---------- */
*,
::before,
::after {
  box-sizing: border-box;
}
body {
  margin: 0;
  background: var(--pf-bg);
  color: var(--pf-text);
  font: 15px/1.5 var(--pf-font-sans);
  -webkit-font-smoothing: antialiased;
}
a {
  color: var(--pf-primary);
}
:focus-visible {
  outline: 2px solid var(--pf-primary);
  outline-offset: 2px;
}
code,
kbd {
  font-family: var(--pf-font-mono);
  font-size: 0.85em;
}
h1,
h2,
h3 {
  margin: 0;
  line-height: 1.25;
}
[hidden] {
  display: none !important;
}
.pf-sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}
.pf-muted {
  color: var(--pf-muted);
}
.pf-small {
  font-size: 0.85rem;
}
.pf-icon {
  width: 20px;
  height: 20px;
  flex: none;
  fill: none;
  stroke: currentColor;
}

/* ---------- shell ---------- */
.pf-app {
  --pf-top: calc(var(--pf-bar-height) + 1px); /* below the sticky <pf-demo-bar> */
  --pf-sidebar-w: 240px;
  display: grid;
  grid-template-columns: var(--pf-sidebar-w) minmax(0, 1fr);
  min-height: calc(100dvh - var(--pf-top));
}
.pf-sidebar {
  position: sticky;
  top: var(--pf-top);
  height: calc(100dvh - var(--pf-top));
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: var(--pf-space-4);
  padding: var(--pf-space-4) var(--pf-space-3);
  background: var(--pf-sidebar-bg);
  color: var(--pf-sidebar-text);
}
.pf-brand {
  display: flex;
  align-items: center;
  gap: var(--pf-space-3);
  padding: var(--pf-space-2);
  color: #fff;
  text-decoration: none;
}
.pf-brand img,
.pf-brand svg {
  width: 36px;
  height: 36px;
}
.pf-brand strong {
  display: block;
  font-size: 1.05rem;
}
.pf-brand small {
  display: block;
  color: var(--pf-sidebar-muted);
  font-size: 0.75rem;
}
.pf-nav {
  display: grid;
  gap: 2px;
}
.pf-nav__label {
  margin: var(--pf-space-3) var(--pf-space-3) var(--pf-space-1);
  color: var(--pf-sidebar-muted);
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}
.pf-nav__item {
  display: flex;
  align-items: center;
  gap: var(--pf-space-3);
  min-height: 40px;
  padding: 8px 12px;
  border-radius: var(--pf-radius-sm);
  color: inherit;
  text-decoration: none;
  font-weight: 500;
  transition:
    background 0.15s ease-out,
    color 0.15s ease-out;
}
.pf-nav__item:hover {
  background: rgb(255 255 255 / 6%);
  color: #fff;
}
.pf-nav__item[aria-current='page'] {
  background: var(--pf-sidebar-active);
  color: #fff;
  box-shadow: 0 4px 14px rgb(37 99 235 / 35%);
}
.pf-nav__item[aria-disabled='true'] {
  opacity: 0.55;
  cursor: default;
}
.pf-nav__item[aria-disabled='true']:hover {
  background: none;
  color: inherit;
}
.pf-soon {
  margin-left: auto;
  padding: 1px 8px;
  border-radius: 999px;
  border: 1px solid currentColor;
  font-size: 0.65rem;
  font-weight: 600;
  text-transform: uppercase;
}
.pf-sidebar__footer {
  margin-top: auto;
  display: grid;
  gap: var(--pf-space-3);
}
.pf-sidebar__card {
  padding: var(--pf-space-3);
  border-radius: var(--pf-radius);
  background: rgb(255 255 255 / 6%);
  font-size: 0.85rem;
}
.pf-user {
  display: flex;
  align-items: center;
  gap: var(--pf-space-3);
  padding: var(--pf-space-2);
}
.pf-user small {
  display: block;
  color: var(--pf-sidebar-muted);
}

.pf-main {
  min-width: 0;
  display: flex;
  flex-direction: column;
}
.pf-topbar {
  position: sticky;
  top: var(--pf-top);
  z-index: 20;
  display: flex;
  align-items: center;
  gap: var(--pf-space-3);
  min-height: 64px;
  padding: var(--pf-space-3) var(--pf-space-6);
  background: color-mix(in srgb, var(--pf-bg) 88%, transparent);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid var(--pf-border);
}
.pf-topbar__title {
  font-size: 1.1rem;
  font-weight: 700;
}
.pf-topbar__end {
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: var(--pf-space-2);
}
.pf-btn.pf-menu-btn {
  display: none; /* beats .pf-btn's inline-flex; shown again at ≤ 900px */
}
.pf-search {
  position: relative;
  flex: 0 1 380px;
  min-width: 0;
}
.pf-search .pf-icon {
  position: absolute;
  left: 12px;
  top: 50%;
  translate: 0 -50%;
  color: var(--pf-muted);
  pointer-events: none;
}
.pf-search .pf-input {
  width: 100%;
  padding-left: 40px;
  border-radius: 999px;
}
.pf-search kbd {
  position: absolute;
  right: 12px;
  top: 50%;
  translate: 0 -50%;
  color: var(--pf-muted);
}
.pf-content {
  display: grid;
  gap: var(--pf-space-6);
  align-content: start;
  padding: var(--pf-space-6);
  width: 100%;
  max-width: 1400px;
}
.pf-page-head {
  display: flex;
  flex-wrap: wrap;
  align-items: end;
  justify-content: space-between;
  gap: var(--pf-space-3);
}
.pf-page-head h1 {
  font-size: 1.6rem;
}
.pf-page-head p {
  margin: var(--pf-space-1) 0 0;
  color: var(--pf-muted);
}

.pf-scrim {
  display: none;
}
@media (max-width: 900px) {
  .pf-app {
    grid-template-columns: minmax(0, 1fr);
  }
  .pf-sidebar {
    position: fixed;
    z-index: 50;
    left: 0;
    width: min(280px, 85vw);
    transform: translateX(-100%);
    transition: transform 0.25s ease-out;
  }
  .pf-app[data-nav-open] .pf-sidebar {
    transform: none;
  }
  .pf-app[data-nav-open] .pf-scrim {
    display: block;
    position: fixed;
    inset: var(--pf-top) 0 0;
    z-index: 40;
    background: rgb(2 6 23 / 50%);
  }
  .pf-btn.pf-menu-btn {
    display: inline-flex;
  }
  .pf-topbar {
    padding: var(--pf-space-2) var(--pf-space-4);
  }
  .pf-content {
    padding: var(--pf-space-4);
    gap: var(--pf-space-4);
  }
}

/* ---------- grid ---------- */
.pf-grid {
  display: grid;
  gap: var(--pf-space-4);
  grid-template-columns: repeat(12, minmax(0, 1fr));
}
.pf-grid > * {
  grid-column: span 12;
  min-width: 0;
}
.pf-kpis {
  display: grid;
  gap: var(--pf-space-4);
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
}
@media (min-width: 1000px) {
  .pf-span-3 {
    grid-column: span 3 !important;
  }
  .pf-span-4 {
    grid-column: span 4 !important;
  }
  .pf-span-5 {
    grid-column: span 5 !important;
  }
  .pf-span-6 {
    grid-column: span 6 !important;
  }
  .pf-span-7 {
    grid-column: span 7 !important;
  }
  .pf-span-8 {
    grid-column: span 8 !important;
  }
}

/* ---------- card ---------- */
.pf-card {
  background: var(--pf-surface);
  border: 1px solid var(--pf-border);
  border-radius: calc(var(--pf-radius) + 4px);
  box-shadow: var(--pf-shadow-card);
  padding: var(--pf-space-4) var(--pf-space-6) var(--pf-space-6);
}
.pf-card__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--pf-space-3);
  min-height: 40px;
  margin-bottom: var(--pf-space-3);
}
.pf-card__title {
  font-size: 1.05rem;
  font-weight: 700;
}
.pf-card__sub {
  margin: 2px 0 0;
  color: var(--pf-muted);
  font-size: 0.85rem;
}
.pf-card__link {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 0.85rem;
  font-weight: 600;
  text-decoration: none;
  white-space: nowrap;
}
.pf-card__link .pf-icon {
  width: 16px;
  height: 16px;
}
@media (max-width: 900px) {
  .pf-card {
    padding: var(--pf-space-3) var(--pf-space-4) var(--pf-space-4);
  }
}

/* ---------- KPI ---------- */
.pf-kpi {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  grid-template-areas: 'icon label' 'icon value' 'spark spark';
  column-gap: var(--pf-space-3);
  padding: var(--pf-space-4);
}
.pf-kpi__icon {
  grid-area: icon;
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  color: #fff;
  background: var(--pf-kpi-color, var(--pf-primary));
  box-shadow: 0 6px 16px color-mix(in srgb, var(--pf-kpi-color, var(--pf-primary)) 35%, transparent);
}
.pf-kpi__label {
  grid-area: label;
  color: var(--pf-muted);
  font-size: 0.85rem;
}
.pf-kpi__value {
  grid-area: value;
  font: 700 1.45rem/1.2 var(--pf-font-sans);
  font-variant-numeric: tabular-nums;
}
.pf-kpi__foot {
  grid-area: spark;
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: var(--pf-space-3);
  margin-top: var(--pf-space-2);
}
.pf-kpi__spark {
  width: 120px;
  height: 36px;
  color: var(--pf-kpi-color, var(--pf-primary));
}
.pf-kpi--violet {
  --pf-kpi-color: var(--pf-violet);
}
.pf-kpi--green {
  --pf-kpi-color: var(--pf-success);
}
.pf-kpi--amber {
  --pf-kpi-color: var(--pf-warning);
}
.pf-delta {
  display: inline-flex;
  white-space: nowrap;
  align-items: center;
  gap: 2px;
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--pf-success);
}
.pf-delta--down {
  color: var(--pf-danger);
}
.pf-delta__note {
  color: var(--pf-muted);
  font-weight: 500;
}
.pf-delta .pf-icon {
  width: 14px;
  height: 14px;
}

/* ---------- badges ---------- */
.pf-badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 10px;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 600;
  line-height: 1.6;
  white-space: nowrap;
  color: var(--pf-muted);
  background: var(--pf-bg);
}
.pf-badge--pending,
.pf-badge--medium,
.pf-badge--warning {
  color: var(--pf-warning);
  background: var(--pf-warning-soft);
}
.pf-badge--confirmed,
.pf-badge--info {
  color: var(--pf-info);
  background: var(--pf-info-soft);
}
.pf-badge--shipped,
.pf-badge--violet {
  color: var(--pf-violet);
  background: var(--pf-violet-soft);
}
.pf-badge--delivered,
.pf-badge--low,
.pf-badge--success {
  color: var(--pf-success);
  background: var(--pf-success-soft);
}
.pf-badge--cancelled,
.pf-badge--high,
.pf-badge--danger {
  color: var(--pf-danger);
  background: var(--pf-danger-soft);
}
.pf-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: currentColor;
  flex: none;
}

/* ---------- controls ---------- */
.pf-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--pf-space-2);
  min-height: 38px;
  padding: 6px 14px;
  border: 1px solid var(--pf-border);
  border-radius: var(--pf-radius-sm);
  background: var(--pf-surface);
  color: var(--pf-text);
  font: 600 0.9rem/1.2 var(--pf-font-sans);
  text-decoration: none;
  cursor: pointer;
  transition:
    border-color 0.15s ease-out,
    background 0.15s ease-out;
}
.pf-btn:hover {
  border-color: var(--pf-primary);
}
.pf-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.pf-btn--primary {
  background: var(--pf-primary-fill);
  border-color: var(--pf-primary-fill);
  color: var(--pf-primary-contrast);
}
.pf-btn--primary:hover {
  background: color-mix(in srgb, var(--pf-primary-fill) 88%, #000);
}
.pf-btn--ghost {
  background: transparent;
  border-color: transparent;
}
.pf-btn--ghost:hover {
  background: var(--pf-surface);
  border-color: var(--pf-border);
}
.pf-btn--icon {
  position: relative;
  width: 40px;
  min-height: 40px;
  padding: 0;
  border-radius: 50%;
}
.pf-count {
  position: absolute;
  top: -2px;
  right: -2px;
  min-width: 18px;
  height: 18px;
  padding: 0 5px;
  border-radius: 999px;
  background: var(--pf-danger);
  color: #fff;
  font-size: 0.7rem;
  font-weight: 700;
  line-height: 18px;
}
.pf-input,
.pf-select {
  min-height: 38px;
  min-width: 0;
  padding: 6px 12px;
  border: 1px solid var(--pf-border);
  border-radius: var(--pf-radius-sm);
  background: var(--pf-surface);
  color: var(--pf-text);
  font: inherit;
}
textarea.pf-input {
  min-height: 120px;
  resize: vertical;
}
.pf-field {
  display: grid;
  gap: 4px;
  font-size: 0.85rem;
  font-weight: 600;
}
.pf-tabs {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 2px;
  padding: 3px;
  border-radius: var(--pf-radius-sm);
  background: var(--pf-bg);
  border: 1px solid var(--pf-border);
}
.pf-tabs > button,
.pf-tabs > a {
  min-height: 32px;
  padding: 4px 12px;
  border: 0;
  border-radius: calc(var(--pf-radius-sm) - 2px);
  background: transparent;
  color: var(--pf-muted);
  font: 600 0.85rem var(--pf-font-sans);
  text-decoration: none;
  cursor: pointer;
}
.pf-tabs > [aria-pressed='true'],
.pf-tabs > [aria-selected='true'],
.pf-tabs > [aria-current='page'] {
  background: var(--pf-surface);
  color: var(--pf-text);
  box-shadow: var(--pf-shadow-card);
}
@media (pointer: coarse) {
  .pf-btn,
  .pf-input,
  .pf-select,
  .pf-nav__item {
    min-height: 44px;
  }
  .pf-btn--icon {
    width: 44px;
  }
  .pf-tabs > button,
  .pf-tabs > a {
    min-height: 40px;
  }
}

/* ---------- table ---------- */
.pf-table-wrap {
  overflow-x: auto;
  margin: 0 calc(var(--pf-space-2) * -1);
}
.pf-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.9rem;
}
.pf-table th,
.pf-table td {
  padding: 10px var(--pf-space-2);
  text-align: left;
  white-space: nowrap;
  border-bottom: 1px solid var(--pf-border);
}
.pf-table th {
  color: var(--pf-muted);
  font-size: 0.8rem;
  font-weight: 600;
}
.pf-table tbody tr {
  transition: background 0.15s ease-out;
}
.pf-table tbody tr:hover {
  background: var(--pf-bg);
}
.pf-table tbody tr:last-child td {
  border-bottom: 0;
}
.pf-num {
  text-align: right !important;
  font-variant-numeric: tabular-nums;
}

/* ---------- lists, avatar, progress ---------- */
.pf-avatar {
  display: inline-grid;
  place-items: center;
  width: 36px;
  height: 36px;
  flex: none;
  border-radius: 50%;
  background: var(--pf-info-soft);
  color: var(--pf-info);
  font-size: 0.8rem;
  font-weight: 700;
}
.pf-list {
  display: grid;
  gap: var(--pf-space-4);
  margin: 0;
  padding: 0;
  list-style: none;
}
.pf-list__item {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: start;
  gap: var(--pf-space-3);
}
.pf-list__icon {
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  color: var(--pf-list-color, var(--pf-primary));
  background: color-mix(in srgb, var(--pf-list-color, var(--pf-primary)) 14%, transparent);
}
.pf-list__icon .pf-icon {
  width: 18px;
  height: 18px;
}
.pf-list__title {
  font-weight: 600;
}
.pf-list__meta {
  color: var(--pf-muted);
  font-size: 0.8rem;
}
.pf-progress {
  height: 6px;
  border-radius: 999px;
  background: var(--pf-bg);
  overflow: hidden;
}
.pf-progress > span {
  display: block;
  height: 100%;
  border-radius: inherit;
  background: var(--pf-progress-color, var(--pf-primary));
  transform-origin: left;
  transition: transform 0.3s ease-out;
}
.pf-thumb {
  width: 40px;
  height: 40px;
  flex: none;
  padding: 4px;
  border-radius: var(--pf-radius-sm);
  background: var(--pf-bg);
}

/* ---------- banner ---------- */
.pf-banner {
  position: relative;
  overflow: hidden;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.2fr);
  min-height: 132px;
  border-radius: calc(var(--pf-radius) + 4px);
  background: var(--pf-surface);
  border: 1px solid var(--pf-border);
  box-shadow: var(--pf-shadow-card);
}
.pf-banner__text {
  padding: var(--pf-space-6);
  align-self: center;
}
.pf-banner__text h1,
.pf-banner__text h2 {
  font-size: 1.5rem;
}
.pf-banner__text p {
  margin: var(--pf-space-2) 0 0;
  color: var(--pf-muted);
}
.pf-banner__art {
  position: relative;
  clip-path: polygon(12% 0, 100% 0, 100% 100%, 0 100%);
}
.pf-banner__art img,
.pf-banner__art > svg,
.pf-banner__art > span > svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.pf-banner__cta {
  position: absolute;
  right: var(--pf-space-4);
  bottom: var(--pf-space-4);
  max-width: 60%;
  color: #fff;
  text-align: right;
  text-shadow: 0 1px 8px rgb(0 0 0 / 40%);
}
@media (max-width: 700px) {
  .pf-banner {
    grid-template-columns: 1fr;
  }
  .pf-banner__art {
    min-height: 110px;
    clip-path: none;
  }
}

/* ---------- drawer (side panel for details) ---------- */
.pf-drawer {
  position: fixed;
  z-index: 60;
  top: var(--pf-top, 45px);
  right: 0;
  bottom: 0;
  width: min(420px, 100vw);
  display: flex;
  flex-direction: column;
  background: var(--pf-surface);
  border-left: 1px solid var(--pf-border);
  box-shadow: -12px 0 32px rgb(2 6 23 / 18%);
  transform: translateX(100%);
  transition: transform 0.25s ease-out;
}
.pf-drawer[data-open] {
  transform: none;
}
.pf-drawer__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--pf-space-3);
  padding: var(--pf-space-4) var(--pf-space-6);
  border-bottom: 1px solid var(--pf-border);
}
.pf-drawer__body {
  flex: 1;
  overflow-y: auto;
  display: grid;
  align-content: start;
  gap: var(--pf-space-4);
  padding: var(--pf-space-6);
}

/* ---------- empty + skeleton ---------- */
.pf-empty {
  display: grid;
  place-items: center;
  gap: var(--pf-space-2);
  padding: var(--pf-space-8) var(--pf-space-4);
  color: var(--pf-muted);
  text-align: center;
}
.pf-empty .pf-icon {
  width: 32px;
  height: 32px;
}
.pf-skeleton {
  border-radius: var(--pf-radius-sm);
  background: linear-gradient(90deg, var(--pf-bg), var(--pf-border), var(--pf-bg)) 0 0 / 200% 100%;
  animation: pf-shimmer 1.4s linear infinite;
}
@keyframes pf-shimmer {
  to {
    background-position: -200% 0;
  }
}

/* ---------- charts (hand-drawn SVG helpers) ---------- */
.pf-chart {
  display: block;
  width: 100%;
  height: auto;
  overflow: visible;
}
.pf-chart__grid {
  stroke: var(--pf-border);
  stroke-dasharray: 3 4;
}
.pf-chart__axis {
  fill: var(--pf-muted);
  font: 11px var(--pf-font-sans);
}
.pf-chart__line {
  fill: none;
  stroke: var(--pf-chart-color, var(--pf-primary));
  stroke-width: 2.5;
  stroke-linejoin: round;
  stroke-linecap: round;
}
.pf-chart__line--muted {
  stroke: var(--pf-border);
  stroke-dasharray: 5 5;
}
.pf-chart__area {
  fill: var(--pf-chart-color, var(--pf-primary));
  opacity: 0.12;
}
.pf-chart__dot {
  fill: var(--pf-surface);
  stroke: var(--pf-chart-color, var(--pf-primary));
  stroke-width: 2.5;
}
.pf-legend {
  display: grid;
  gap: var(--pf-space-2);
  margin: 0;
  padding: 0;
  list-style: none;
  font-size: 0.9rem;
}
.pf-legend li {
  display: flex;
  align-items: center;
  gap: var(--pf-space-2);
}
.pf-legend li > :last-child {
  margin-left: auto;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}

@media (prefers-reduced-motion: reduce) {
  *,
  ::before,
  ::after {
    transition-duration: 0.01ms !important;
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
  }
}
`;function D(e){return new Worker(`/portfolio/demo/php/assets/worker-kExMil3e.js`,{type:`module`,name:e?.name})}function O(e){let t=new D,n=0,r=new Map,i=new Map;return t.onmessage=({data:t})=>{if(`type`in t){r.set(t.url,[t.loaded,t.total]);let n=0,i=0,a=!0;for(let[e,t]of r.values())[n,i,a]=[n+e,i+t,a&&t>0];return e?.(n,a?i:0)}let n=i.get(t.id);i.delete(t.id),t.ok?n?.resolve(t.value):n?.reject(Error(t.error))},t.onerror=e=>{for(let t of i.values())t.reject(Error(e.message||`PHP worker failed to load`));i.clear()},{worker:t,call:e=>new Promise((r,a)=>{let o=n++;i.set(o,{resolve:r,reject:a}),t.postMessage({...e,id:o})})}}async function k({options:e,prefixes:t,onProgress:n}){let r=navigator.serviceWorker;await r.register(`/portfolio/demo/php/sw.js?php=${t.join(`,`)}`,{scope:`/portfolio/demo/php/`}),r.controller||await new Promise(e=>r.addEventListener(`controllerchange`,e,{once:!0}));let i=O(n),a=i.call({type:`boot`,options:e}),o=await a;r.addEventListener(`message`,async e=>{if(e.data?.type!==`php-request`)return;let t=e.ports[0];try{await a;let n=await i.call({type:`request`,request:e.data.request});t?.postMessage(n,[n.body.buffer])}catch(e){t?.postMessage({error:String(e)})}});let s=()=>(i.worker.terminate(),i=O(n),a=i.call({type:`boot`,options:e}),a);return{info:o,restart:s,async run(e,t=5e3){await a;let n,r=new Promise(e=>n=setTimeout(()=>e(null),t)),o=await Promise.race([i.call({type:`run`,code:e}),r]);return clearTimeout(n),o||(await s(),{stdout:``,stderr:``,exitCode:-1,ms:t,timedOut:!0})}}}var A=[[`fetch()`,`iframe / page`],[`Service Worker`,`sw.js intercepts`],[`Host page`,`postMessage`],[`Web Worker`,`php-wasm`],[`PHP 8.3`,`index.php router`],[`PDO`,`SQLite (in memory)`]],j=140,M=30,N=`http://www.w3.org/2000/svg`;function P(e){let t=A.length*j+(A.length-1)*M;e.setAttribute(`viewBox`,`0 0 ${t} 96`),e.setAttribute(`aria-label`,A.map(e=>e[0]).join(` → `)),e.innerHTML=`<defs><marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 z" class="flow-arrowhead"/></marker></defs>`;let n=A.map(([t,n],r)=>{let i=r*170,a=document.createElementNS(N,`g`);return a.innerHTML=`<rect x="${i}" y="16" width="${j}" height="62" rx="10" class="flow-box"/>
      <text x="${i+j/2}" y="44" text-anchor="middle" class="flow-label">${t}</text>
      <text x="${i+j/2}" y="63" text-anchor="middle" class="flow-sub">${n}</text>
      ${r<A.length-1?`<path d="M${i+j+4} 47 H${i+j+M-6}" class="flow-arrow" marker-end="url(#arrow)"/>`:``}`,e.append(a),a});if(!matchMedia(`(prefers-reduced-motion: reduce)`).matches){for(let e of n)e.style.opacity=`0`;new IntersectionObserver(([e],t)=>{e?.isIntersecting&&(t.disconnect(),n.forEach((e,t)=>e.animate([{opacity:0,transform:`translateY(12px)`},{opacity:1,transform:`none`}],{duration:400,delay:t*180,fill:`forwards`,easing:`ease-out`})))},{threshold:.6}).observe(e)}}var F={"Hello + versions":`<?php
echo "Hello from PHP " . PHP_VERSION . " on " . PHP_OS . "\\n";
echo "Extensions: " . implode(', ', array_slice(get_loaded_extensions(), 0, 12)) . " …\\n";`,"Query the products DB":`<?php
require '/www/db.php';
foreach (db()->query('SELECT name, stock FROM products ORDER BY stock DESC') as $row) {
    printf("%-22s %3d in stock\\n", $row['name'], $row['stock']);
}`,"phpinfo()":`<?php phpinfo();`,"Classes + match":`<?php
enum Plan: string { case Free = 'free'; case Pro = 'pro'; }
final class Invoice {
    public function __construct(public readonly Plan $plan, public readonly int $seats) {}
    public function total(): int { return match ($this->plan) { Plan::Free => 0, Plan::Pro => 12 * $this->seats }; }
}
echo (new Invoice(Plan::Pro, 5))->total(), "\\n";`,"Warning + exception":`<?php
echo $undefined ?? "null-coalescing is fine\\n";
echo 10 / 0;`,"Infinite loop (stopped after 5 s)":`<?php
while (true) {}`},I=e=>document.getElementById(e),L=Object.assign({"../php/app.php":e,"../php/db.php":t,"../php/index.php":n,"../php/seed.php":r}),R=Object.assign({"../../../packages/ui-kit/illustrations/bracelet.svg":i,"../../../packages/ui-kit/illustrations/coin.svg":a,"../../../packages/ui-kit/illustrations/diamond.svg":o,"../../../packages/ui-kit/illustrations/earrings.svg":s,"../../../packages/ui-kit/illustrations/gold-bar.svg":c,"../../../packages/ui-kit/illustrations/hero-skyline.svg":l,"../../../packages/ui-kit/illustrations/necklace.svg":u,"../../../packages/ui-kit/illustrations/ring.svg":d,"../../../packages/ui-kit/illustrations/silver-bar.svg":f,"../../../packages/ui-kit/illustrations/watch.svg":p}),z=e=>e.split(`/`).pop()??e,B={...Object.fromEntries(Object.entries(L).map(([e,t])=>[`/www/${z(e)}`,t])),...Object.fromEntries(Object.entries(R).map(([e,t])=>[`/www/app/img/${z(e)}`,t])),"/www/app/tokens.css":T,"/www/app/kit.css":E},V=`/portfolio/demo/php/`;for(let e of document.querySelectorAll(`use[data-icon]`))e.setAttribute(`href`,`${te}#${e.dataset.icon}`);I(`logo`).src=ne;var H=()=>{let e=location.hash===`#/how`;I(`view-products`).hidden=e,I(`view-how`).hidden=!e;for(let t of document.querySelectorAll(`[data-route]`))t.dataset.route===(e?`how`:`products`)?t.setAttribute(`aria-current`,`page`):t.removeAttribute(`aria-current`)};addEventListener(`hashchange`,H),H();var U=I(`app-shell`),W=I(`sidebar`),G=I(`menu`),K=matchMedia(`(max-width: 900px)`),q=e=>{U.toggleAttribute(`data-nav-open`,e),G.setAttribute(`aria-expanded`,String(e)),W.inert=K.matches&&!e};G.onclick=()=>q(!0),I(`scrim`).onclick=()=>q(!1),W.addEventListener(`click`,e=>e.target.closest(`a`)&&q(!1)),addEventListener(`keydown`,e=>e.key===`Escape`&&q(!1)),K.addEventListener(`change`,()=>q(!1)),q(!1),P(I(`flow`)),I(`source`).href=`https://github.com/SkyWalk11/portfolio/tree/main/apps/php-demo`;var J=I(`versions`),Y=(e,t)=>{let n=document.createElement(`div`);n.innerHTML=`<dt></dt><dd><code></code></dd>`,n.querySelector(`dt`).textContent=e,n.querySelector(`code`).textContent=t,J.append(n)};for(let[e,t]of Object.entries({"@php-wasm/web":`3.1.64`,"@php-wasm/universal":`3.1.64`,vite:`8.4.0`}))Y(e,t);var X=I(`code`),Z=I(`preset`);for(let e of Object.keys(F))Z.add(new Option(e,e));X.value=F[Z.value]??``,Z.onchange=()=>X.value=F[Z.value]??``;var Q=e=>(e/1048576).toFixed(1),$=I(`load-text`),re=I(`load-bar`);try{if(!(`serviceWorker`in navigator))throw Error(`This browser has no Service Worker support.`);let e=await k({prefixes:[`api/`,`app/`],options:{files:B,docRoot:`/www`,absoluteUrl:new URL(V,location.origin).href,boot:`<?php require '/www/seed.php';`},onProgress(e,t){let n=t?Math.min(99,e/t*100):0;re.style.transform=`scaleX(${n/100})`,$.textContent=t?`Downloading PHP runtime… ${Q(e)} / ${Q(t)} MB`:`Downloading PHP runtime… ${Q(e)} MB`}}),{info:t}=e;document.querySelector(`pf-demo-bar`)?.setAttribute(`version`,`${t.php} · SQLite ${t.sqlite}`);let n=I(`php-status`);n.className=`pf-badge pf-badge--success`,n.innerHTML=`<span class="pf-dot"></span> PHP `,n.append(t.php,` running`),Y(`PHP (live)`,t.php),Y(`SQLite (live)`,t.sqlite),Y(`PHP_OS (live)`,t.os);let r=new URLSearchParams(location.search).get(`to`)?.replace(/^\//,``),i=I(`app`);i.src=r?.startsWith(`app/`)?r:`app/`,r?.startsWith(`api/`)&&(location.hash=`#/how`,I(`path`).value=r),i.hidden=!1,I(`loader`).hidden=!0;let a=I(`explorer`),o=I(`method`),s=I(`path`),c=I(`body`),l=I(`send`),u=I(`res-status`),d=I(`res-meta`),f=I(`res-body`);l.disabled=!1;for(let e of document.querySelectorAll(`[data-req]`))e.onclick=()=>{let[t=`GET`,n=``,...r]=(e.dataset.req??``).split(` `);o.value=t,s.value=n,c.value=r.join(` `),a.requestSubmit()};a.onsubmit=async e=>{e.preventDefault(),l.disabled=!0;let t=performance.now();try{let e=await fetch(`${V}${s.value.replace(/^\//,``)}`,{method:o.value,headers:c.value.trim()?{"content-type":`application/json`}:{},body:[`GET`,`DELETE`].includes(o.value)||!c.value.trim()?void 0:c.value}),n=await e.text(),r=e.ok?`success`:e.status>=500?`danger`:`warning`;u.className=`pf-badge pf-badge--${r}`,u.textContent=`${e.status} ${e.statusText||``}`.trim(),d.textContent=`${(performance.now()-t).toFixed(0)} ms · ${e.headers.get(`content-type`)??`no body`} · served by ${e.headers.get(`x-served-by`)??`network`}`,f.textContent=n||`(empty body)`,o.value!==`GET`&&e.ok&&i.contentWindow?.location.reload()}catch(e){u.className=`pf-badge pf-badge--danger`,u.textContent=`Failed`,f.textContent=String(e)}l.disabled=!1};let p=I(`run`),m=I(`meta`),h=I(`stdout`),g=I(`html-out`),_=I(`stderr`);p.disabled=!1,p.onclick=async()=>{p.disabled=!0,m.textContent=`Running…`;let t=await e.run(X.value),n=/<(html|table|body|div)\b/i.test(t.stdout);h.hidden=n,g.hidden=!n,n?g.srcdoc=t.stdout:h.textContent=t.stdout||`(no output)`,_.hidden=!t.stderr,_.textContent=t.stderr,m.textContent=t.timedOut?`Stopped after 5 s — PHP was restarted, so the database was reset.`:`exit ${t.exitCode} · ${t.ms.toFixed(0)} ms`,t.timedOut&&i.contentWindow?.location.reload(),p.disabled=!1}}catch(e){$.textContent=`PHP could not start: ${e instanceof Error?e.message:String(e)}`}