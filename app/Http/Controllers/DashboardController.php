<?php

namespace App\Http\Controllers;

use App\Models\Laptop;
use App\Models\MobileAccessory;
use App\Models\StockHistory;
use App\Models\User;
use Illuminate\Support\Carbon;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        $laptops = Laptop::where('is_archived', false)->get();
        $accessories = MobileAccessory::where('is_archived', false)->get();

        // ── Stats ────────────────────────────────────────────
        $totalDevices = $laptops->count() + $accessories->count();
        $totalStock = $laptops->sum('stock') + $accessories->sum('stock');
        $totalValue = $laptops->sum(fn ($l) => $l->price * $l->stock)
                    + $accessories->sum(fn ($a) => $a->price * $a->stock);

        $lowStockItems = $laptops->where('stock', '>', 0)->where('stock', '<', 10)->count()
                       + $accessories->where('stock', '>', 0)->where('stock', '<', 10)->count();
        $outOfStock = $laptops->where('stock', '<=', 0)->count()
                    + $accessories->where('stock', '<=', 0)->count();

        // ── Recent Activity (from stock_histories) ───────────
        $recentActivity = StockHistory::orderByDesc('created_at')
            ->take(10)
            ->get()
            ->map(fn ($h) => [
                'id' => $h->id,
                'action' => $h->action,
                'note' => $h->note,
                'quantity_change' => $h->quantity_change,
                'stock_after' => $h->stock_after,
                'product_type' => $h->product_type,
                'time' => $h->created_at->diffForHumans(),
                'date' => $h->created_at->format('M d, Y'),
            ]);

        // ── Top items by stock value ─────────────────────────
        $topLaptops = $laptops->map(fn ($l) => [
            'id' => $l->id,
            'title' => $l->title,
            'brand' => $l->brand,
            'stock' => $l->stock,
            'price' => $l->price,
            'value' => $l->price * $l->stock,
            'thumbnail' => $l->thumbnail,
            'type' => 'laptop',
            'status' => $l->availability_status,
        ]);

        $topAccessories = $accessories->map(fn ($a) => [
            'id' => $a->id,
            'title' => $a->title,
            'brand' => $a->brand,
            'stock' => $a->stock,
            'price' => $a->price,
            'value' => $a->price * $a->stock,
            'thumbnail' => $a->thumbnail,
            'type' => 'accessory',
            'status' => $a->availability_status,
        ]);

        $topItems = $topLaptops->concat($topAccessories)
            ->sortByDesc('value')
            ->take(5)
            ->values();

        // ── Monthly stock movement (last 6 months) ──────────
        $monthlyData = [];
        for ($i = 5; $i >= 0; $i--) {
            $month = Carbon::now()->subMonths($i);
            $label = $month->format('M');
            $start = $month->copy()->startOfMonth();
            $end = $month->copy()->endOfMonth();

            $added = StockHistory::where('action', 'added')
                ->whereBetween('created_at', [$start, $end])
                ->sum('quantity_change');

            $sold = StockHistory::where('action', 'checkout')
                ->whereBetween('created_at', [$start, $end])
                ->sum('quantity_change');

            $monthlyData[] = [
                'month' => $label,
                'added' => abs($added),
                'sold' => abs($sold),
            ];
        }

        // ── Category breakdown ───────────────────────────────
        $categories = [
            ['name' => 'Laptops', 'count' => $laptops->count(), 'stock' => $laptops->sum('stock'), 'value' => round($laptops->sum(fn ($l) => $l->price * $l->stock), 2)],
            ['name' => 'Accessories', 'count' => $accessories->count(), 'stock' => $accessories->sum('stock'), 'value' => round($accessories->sum(fn ($a) => $a->price * $a->stock), 2)],
        ];

        return Inertia::render('Dashboard', [
            'stats' => [
                'totalDevices' => $totalDevices,
                'totalStock' => $totalStock,
                'totalValue' => round($totalValue, 2),
                'lowStock' => $lowStockItems,
                'outOfStock' => $outOfStock,
            ],
            'recentActivity' => $recentActivity,
            'topItems' => $topItems,
            'monthlyData' => $monthlyData,
            'categories' => $categories,
        ]);
    }
}
