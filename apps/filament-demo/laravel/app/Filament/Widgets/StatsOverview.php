<?php

namespace App\Filament\Widgets;

use App\Models\Customer;
use App\Models\Order;
use Filament\Widgets\StatsOverviewWidget;
use Filament\Widgets\StatsOverviewWidget\Stat;

class StatsOverview extends StatsOverviewWidget
{
    protected static ?int $sort = 1;

    // Render with the page (small mock data): lazy placeholders resizing caused layout shift.
    protected static bool $isLazy = false;

    protected function getStats(): array
    {
        // One grouped query per series over a bounded window (12 months), not per-row scans.
        $monthly = Order::query()
            ->where('status', '!=', 'cancelled')
            ->where('ordered_at', '>=', now()->subMonths(11)->startOfMonth())
            ->selectRaw("strftime('%Y-%m', ordered_at) as m, sum(total) as revenue, count(*) as n")
            ->groupBy('m')
            ->orderBy('m')
            ->get();

        return [
            Stat::make('Revenue (12 mo)', '$'.number_format((float) $monthly->sum('revenue')))
                ->description('Paid, shipped and pending orders')
                ->chart($monthly->pluck('revenue')->map(fn ($v) => (float) $v)->all())
                ->color('success'),
            Stat::make('Orders (12 mo)', (string) $monthly->sum('n'))
                ->description(Order::where('status', 'pending')->count().' pending')
                ->chart($monthly->pluck('n')->all())
                ->color('primary'),
            Stat::make('Customers', (string) Customer::count())
                ->description(Customer::where('status', 'active')->count().' active')
                ->color('info'),
        ];
    }
}
