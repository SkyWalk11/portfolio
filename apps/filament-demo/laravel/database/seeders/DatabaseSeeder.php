<?php

namespace Database\Seeders;

use App\Models\Customer;
use App\Models\Order;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Carbon;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Mock data for the UI showcase. Runs in CI with --no-dev (no Faker), so it is a seeded
     * mt_rand over small name lists: the same rows every build.
     */
    public function run(): void
    {
        // Public demo login: the database lives in each visitor's browser.
        User::create(['name' => 'Demo Admin', 'email' => 'demo@example.com', 'password' => 'password']);

        mt_srand(42);
        $pick = fn (array $a) => $a[mt_rand(0, count($a) - 1)];
        $first = ['Ada', 'Grace', 'Linus', 'Ken', 'Barbara', 'Dennis', 'Margaret', 'Guido', 'Somsouk', 'Khamphone', 'Noy', 'Keo'];
        $last = ['Hopper', 'Torvalds', 'Thompson', 'Liskov', 'Ritchie', 'Hamilton', 'Rossum', 'Phoumixay', 'Sengdara', 'Inthavong'];
        $companies = ['Acme', 'Globex', 'Initech', 'Umbrella', 'Hooli', 'Stark', 'Wayne', 'Mekong', 'Vientiane', 'Lao Gold'];
        $suffix = ['Labs', 'Cloud', 'Trading', 'Group', 'Retail', 'Systems'];
        $countries = ['LA', 'TH', 'VN', 'SG', 'JP', 'US', 'DE', 'FR'];
        $now = Carbon::create(2026, 11, 24, 17);

        for ($i = 1; $i <= 30; $i++) {
            $name = $pick($first).' '.$pick($last);
            $customer = Customer::create([
                'name' => $name,
                'email' => strtolower(str_replace(' ', '.', $name))."{$i}@example.com",
                'company' => $pick($companies).' '.$pick($suffix),
                'country' => $pick($countries),
                'status' => $pick(['active', 'active', 'active', 'lead', 'churned']),
                'created_at' => $now->copy()->subDays(mt_rand(30, 700)),
            ]);
            $orders = $customer->status === 'lead' ? 0 : mt_rand(1, 7);
            for ($n = 0; $n < $orders; $n++) {
                $age = (int) (365 * (1 - sqrt(mt_rand() / mt_getrandmax()))); // more recent orders
                Order::create([
                    'customer_id' => $customer->id,
                    'number' => sprintf('SO-%04d', Order::count() + 1),
                    'total' => mt_rand(4000, 250000) / 100,
                    'status' => $age > 20 ? $pick(['paid', 'shipped', 'shipped', 'cancelled']) : $pick(['pending', 'paid']),
                    'ordered_at' => $now->copy()->subDays($age)->subMinutes(mt_rand(0, 600)),
                ]);
            }
        }
    }
}
