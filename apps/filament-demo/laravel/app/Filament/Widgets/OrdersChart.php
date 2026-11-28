<?php

namespace App\Filament\Widgets;

use App\Models\Order;
use Filament\Widgets\ChartWidget;

class OrdersChart extends ChartWidget
{
    protected ?string $heading = 'Orders per month';

    protected static ?int $sort = 2;

    // Render with the page (small mock data): lazy placeholders resizing caused layout shift.
    protected static bool $isLazy = false;

    protected int|string|array $columnSpan = 'full';

    protected ?string $maxHeight = '260px';

    protected function getData(): array
    {
        $rows = Order::query()
            ->where('ordered_at', '>=', now()->subMonths(11)->startOfMonth())
            ->selectRaw("strftime('%Y-%m', ordered_at) as m, count(*) as n")
            ->groupBy('m')
            ->pluck('n', 'm');
        $months = collect(range(11, 0))->map(fn ($i) => now()->subMonths($i)->format('Y-m'));

        return [
            'datasets' => [[
                'label' => 'Orders',
                'data' => $months->map(fn ($m) => (int) ($rows[$m] ?? 0))->all(),
                'fill' => true,
                'tension' => 0.35,
            ]],
            'labels' => $months->map(fn ($m) => date('M', strtotime("$m-01")))->all(),
        ];
    }

    protected function getType(): string
    {
        return 'line';
    }
}
