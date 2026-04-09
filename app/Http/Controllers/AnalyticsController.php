<?php

namespace App\Http\Controllers;

use App\Models\Laptop;
use App\Models\MobileAccessory;
use App\Models\StockHistory;
use Illuminate\Support\Carbon;
use Inertia\Inertia;

class AnalyticsController extends Controller
{
    public function index()
    {
        $laptops = Laptop::where('is_archived', false)->get();
        $accessories = MobileAccessory::where('is_archived', false)->get();

        // ── Revenue Analytics (from checkouts) ───────────────
        $totalRevenue = 0;
        $monthlyRevenue = [];
        for ($i = 5; $i >= 0; $i--) {
            $month = Carbon::now()->subMonths($i);
            $start = $month->copy()->startOfMonth();
            $end = $month->copy()->endOfMonth();

            $checkouts = StockHistory::where('action', 'checkout')
                ->whereBetween('created_at', [$start, $end])
                ->get();

            $revenue = 0;
            foreach ($checkouts as $c) {
                $product = $c->product_type === 'laptop'
                    ? Laptop::find($c->product_id)
                    : MobileAccessory::find($c->product_id);
                if ($product) {
                    $revenue += abs($c->quantity_change) * $product->price;
                }
            }

            $totalRevenue += $revenue;
            $monthlyRevenue[] = [
                'month' => $month->format('M'),
                'revenue' => round($revenue, 2),
            ];
        }

        // ── Stock Movement Trends (6 months) ────────────────
        $stockTrends = [];
        for ($i = 5; $i >= 0; $i--) {
            $month = Carbon::now()->subMonths($i);
            $start = $month->copy()->startOfMonth();
            $end = $month->copy()->endOfMonth();

            $added = StockHistory::where('action', 'added')
                ->whereBetween('created_at', [$start, $end])
                ->sum('quantity_change');

            $sold = StockHistory::where('action', 'checkout')
                ->whereBetween('created_at', [$start, $end])
                ->sum('quantity_change');

            $updated = StockHistory::where('action', 'updated')
                ->whereBetween('created_at', [$start, $end])
                ->sum('quantity_change');

            $stockTrends[] = [
                'month' => $month->format('M'),
                'added' => abs($added),
                'sold' => abs($sold),
                'restocked' => abs($updated),
            ];
        }

        // ── Category Performance ────────────────────────────
        $laptopCheckouts = StockHistory::where('product_type', 'laptop')
            ->where('action', 'checkout')->sum('quantity_change');
        $accessoryCheckouts = StockHistory::where('product_type', 'accessory')
            ->where('action', 'checkout')->sum('quantity_change');

        $laptopRevenue = 0;
        $checkoutsL = StockHistory::where('product_type', 'laptop')->where('action', 'checkout')->get();
        foreach ($checkoutsL as $c) {
            $p = Laptop::find($c->product_id);
            if ($p) $laptopRevenue += abs($c->quantity_change) * $p->price;
        }

        $accessoryRevenue = 0;
        $checkoutsA = StockHistory::where('product_type', 'accessory')->where('action', 'checkout')->get();
        foreach ($checkoutsA as $c) {
            $p = MobileAccessory::find($c->product_id);
            if ($p) $accessoryRevenue += abs($c->quantity_change) * $p->price;
        }

        $categoryPerformance = [
            [
                'name' => 'Laptops',
                'products' => $laptops->count(),
                'unitsSold' => abs($laptopCheckouts),
                'revenue' => round($laptopRevenue, 2),
                'stockValue' => round($laptops->sum(fn($l) => $l->price * $l->stock), 2),
                'avgPrice' => round($laptops->avg('price') ?? 0, 2),
            ],
            [
                'name' => 'Accessories',
                'products' => $accessories->count(),
                'unitsSold' => abs($accessoryCheckouts),
                'revenue' => round($accessoryRevenue, 2),
                'stockValue' => round($accessories->sum(fn($a) => $a->price * $a->stock), 2),
                'avgPrice' => round($accessories->avg('price') ?? 0, 2),
            ],
        ];

        // ── Top Selling Products ────────────────────────────
        $allCheckouts = StockHistory::where('action', 'checkout')
            ->selectRaw('product_type, product_id, SUM(ABS(quantity_change)) as total_sold')
            ->groupBy('product_type', 'product_id')
            ->orderByDesc('total_sold')
            ->take(10)
            ->get();

        $topSelling = $allCheckouts->map(function ($item) {
            $product = $item->product_type === 'laptop'
                ? Laptop::find($item->product_id)
                : MobileAccessory::find($item->product_id);
            if (!$product) return null;
            return [
                'id' => $product->id,
                'title' => $product->title,
                'brand' => $product->brand,
                'type' => $item->product_type,
                'unitsSold' => (int) $item->total_sold,
                'revenue' => round($item->total_sold * $product->price, 2),
                'currentStock' => $product->stock,
                'thumbnail' => $product->thumbnail,
            ];
        })->filter()->values();

        // ── Stock Health Distribution ───────────────────────
        $all = $laptops->concat($accessories);
        $inStock = $all->where('stock', '>=', 10)->count();
        $lowStock = $all->where('stock', '>', 0)->where('stock', '<', 10)->count();
        $outOfStock = $all->where('stock', '<=', 0)->count();
        $total = $all->count() ?: 1;

        $stockHealth = [
            ['label' => 'Healthy', 'count' => $inStock, 'pct' => round($inStock / $total * 100)],
            ['label' => 'Low Stock', 'count' => $lowStock, 'pct' => round($lowStock / $total * 100)],
            ['label' => 'Out of Stock', 'count' => $outOfStock, 'pct' => round($outOfStock / $total * 100)],
        ];

        // ── Brand Distribution ──────────────────────────────
        $brandMap = [];
        foreach ($all as $product) {
            $brand = $product->brand ?: 'Unknown';
            if (!isset($brandMap[$brand])) {
                $brandMap[$brand] = ['count' => 0, 'stock' => 0, 'value' => 0];
            }
            $brandMap[$brand]['count']++;
            $brandMap[$brand]['stock'] += $product->stock;
            $brandMap[$brand]['value'] += $product->price * $product->stock;
        }
        $brandDistribution = collect($brandMap)->map(fn($v, $k) => [
            'brand' => $k,
            'products' => $v['count'],
            'stock' => $v['stock'],
            'value' => round($v['value'], 2),
        ])->sortByDesc('value')->values()->take(8)->toArray();

        // ── Summary Stats ───────────────────────────────────
        $totalSold = abs(StockHistory::where('action', 'checkout')->sum('quantity_change'));
        $totalAdded = StockHistory::where('action', 'added')->sum('quantity_change');
        $avgOrderValue = $totalSold > 0 ? round($totalRevenue / $totalSold, 2) : 0;

        $summaryStats = [
            'totalRevenue' => round($totalRevenue, 2),
            'totalUnitsSold' => (int) $totalSold,
            'totalUnitsAdded' => (int) $totalAdded,
            'avgOrderValue' => $avgOrderValue,
            'totalProducts' => $all->count(),
            'totalBrands' => count($brandMap),
        ];

        return Inertia::render('Analytics', [
            'summaryStats' => $summaryStats,
            'monthlyRevenue' => $monthlyRevenue,
            'stockTrends' => $stockTrends,
            'categoryPerformance' => $categoryPerformance,
            'topSelling' => $topSelling,
            'stockHealth' => $stockHealth,
            'brandDistribution' => $brandDistribution,
        ]);
    }
}
