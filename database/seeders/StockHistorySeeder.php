<?php

namespace Database\Seeders;

use App\Models\Laptop;
use App\Models\MobileAccessory;
use App\Models\StockHistory;
use Illuminate\Database\Seeder;
use Illuminate\Support\Carbon;

class StockHistorySeeder extends Seeder
{
    public function run(): void
    {
        StockHistory::truncate();

        // ── Laptops: simulate initial stock-in spread across last 3 months ──
        $laptops = Laptop::all();
        foreach ($laptops as $i => $laptop) {
            // Initial add — spread across months 2-3 ago
            $addedAt = Carbon::now()->subMonths(rand(2, 3))->subDays(rand(0, 15))->setTime(rand(8, 17), rand(0, 59));
            StockHistory::create([
                'product_type' => 'laptop',
                'product_id' => $laptop->id,
                'action' => 'added',
                'quantity_change' => $laptop->stock + rand(5, 20), // original stock was higher
                'stock_after' => $laptop->stock + rand(5, 20),
                'note' => "New laptop added: {$laptop->title}",
                'created_at' => $addedAt,
                'updated_at' => $addedAt,
            ]);

            // Simulate some checkouts over time
            $soldQty = rand(3, 10);
            $soldAt = Carbon::now()->subMonths(rand(1, 2))->subDays(rand(0, 10))->setTime(rand(9, 16), rand(0, 59));
            StockHistory::create([
                'product_type' => 'laptop',
                'product_id' => $laptop->id,
                'action' => 'checkout',
                'quantity_change' => -$soldQty,
                'stock_after' => $laptop->stock + rand(5, 15),
                'note' => "Sold {$soldQty} unit(s) of {$laptop->title}",
                'created_at' => $soldAt,
                'updated_at' => $soldAt,
            ]);

            // Some recent restocks this month
            if ($i % 2 === 0) {
                $restockQty = rand(10, 25);
                $restockAt = Carbon::now()->subDays(rand(1, 8))->setTime(rand(9, 15), rand(0, 59));
                StockHistory::create([
                    'product_type' => 'laptop',
                    'product_id' => $laptop->id,
                    'action' => 'updated',
                    'quantity_change' => $restockQty,
                    'stock_after' => $laptop->stock,
                    'note' => "Updated: {$laptop->title} (stock +{$restockQty})",
                    'created_at' => $restockAt,
                    'updated_at' => $restockAt,
                ]);
            }

            // Recent sale this month
            if ($i % 3 === 0) {
                $recentSold = rand(2, 5);
                $recentAt = Carbon::now()->subDays(rand(0, 5))->setTime(rand(10, 17), rand(0, 59));
                StockHistory::create([
                    'product_type' => 'laptop',
                    'product_id' => $laptop->id,
                    'action' => 'checkout',
                    'quantity_change' => -$recentSold,
                    'stock_after' => $laptop->stock,
                    'note' => "Sold {$recentSold} unit(s) of {$laptop->title}",
                    'created_at' => $recentAt,
                    'updated_at' => $recentAt,
                ]);
            }
        }

        // ── Accessories: same pattern ────────────────────────
        $accessories = MobileAccessory::all();
        foreach ($accessories as $i => $acc) {
            // Initial add
            $addedAt = Carbon::now()->subMonths(rand(2, 3))->subDays(rand(0, 15))->setTime(rand(8, 17), rand(0, 59));
            StockHistory::create([
                'product_type' => 'accessory',
                'product_id' => $acc->id,
                'action' => 'added',
                'quantity_change' => $acc->stock + rand(10, 30),
                'stock_after' => $acc->stock + rand(10, 30),
                'note' => "New accessory added: {$acc->title}",
                'created_at' => $addedAt,
                'updated_at' => $addedAt,
            ]);

            // Sales spread across months
            $soldQty = rand(5, 15);
            $soldAt = Carbon::now()->subMonths(rand(1, 2))->subDays(rand(0, 12))->setTime(rand(9, 16), rand(0, 59));
            StockHistory::create([
                'product_type' => 'accessory',
                'product_id' => $acc->id,
                'action' => 'checkout',
                'quantity_change' => -$soldQty,
                'stock_after' => $acc->stock + rand(5, 20),
                'note' => "Sold {$soldQty} unit(s) of {$acc->title}",
                'created_at' => $soldAt,
                'updated_at' => $soldAt,
            ]);

            // Restock some this month
            if ($i % 3 === 0) {
                $restockQty = rand(15, 40);
                $restockAt = Carbon::now()->subDays(rand(2, 10))->setTime(rand(8, 14), rand(0, 59));
                StockHistory::create([
                    'product_type' => 'accessory',
                    'product_id' => $acc->id,
                    'action' => 'updated',
                    'quantity_change' => $restockQty,
                    'stock_after' => $acc->stock,
                    'note' => "Updated: {$acc->title} (stock +{$restockQty})",
                    'created_at' => $restockAt,
                    'updated_at' => $restockAt,
                ]);
            }

            // Recent sales
            if ($i % 2 === 0) {
                $recentSold = rand(3, 8);
                $recentAt = Carbon::now()->subDays(rand(0, 4))->setTime(rand(10, 17), rand(0, 59));
                StockHistory::create([
                    'product_type' => 'accessory',
                    'product_id' => $acc->id,
                    'action' => 'checkout',
                    'quantity_change' => -$recentSold,
                    'stock_after' => $acc->stock,
                    'note' => "Sold {$recentSold} unit(s) of {$acc->title}",
                    'created_at' => $recentAt,
                    'updated_at' => $recentAt,
                ]);
            }
        }

        $total = StockHistory::count();
        echo "Seeded {$total} stock history entries.\n";
    }
}
