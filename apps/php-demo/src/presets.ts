export const presets: Record<string, string> = {
  'Hello + versions': `<?php
echo "Hello from PHP " . PHP_VERSION . " on " . PHP_OS . "\\n";
echo "Extensions: " . implode(', ', array_slice(get_loaded_extensions(), 0, 12)) . " …\\n";`,
  'Query the products DB': `<?php
require '/www/db.php';
foreach (db()->query('SELECT name, stock FROM products ORDER BY stock DESC') as $row) {
    printf("%-22s %3d in stock\\n", $row['name'], $row['stock']);
}`,
  'phpinfo()': `<?php phpinfo();`,
  'Classes + match': `<?php
enum Plan: string { case Free = 'free'; case Pro = 'pro'; }
final class Invoice {
    public function __construct(public readonly Plan $plan, public readonly int $seats) {}
    public function total(): int { return match ($this->plan) { Plan::Free => 0, Plan::Pro => 12 * $this->seats }; }
}
echo (new Invoice(Plan::Pro, 5))->total(), "\\n";`,
  'Warning + exception': `<?php
echo $undefined ?? "null-coalescing is fine\\n";
echo 10 / 0;`,
  'Infinite loop (stopped after 5 s)': `<?php
while (true) {}`,
};
