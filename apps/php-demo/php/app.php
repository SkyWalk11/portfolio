<?php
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
</script>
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
if (last) document.querySelector(`[data-id="${last}"]`)?.classList.add('new');
sessionStorage.removeItem('pf-new');
</script>
</body>
</html>
