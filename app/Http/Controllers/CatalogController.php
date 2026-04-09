<?php

namespace App\Http\Controllers;

use App\Models\Laptop;
use App\Models\MobileAccessory;
use App\Models\StockHistory;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CatalogController extends Controller
{
    // ── Laptops ──────────────────────────────────────────────

    public function Laptop()
    {
        $laptops = Laptop::where('is_archived', false)->get();
        $stockHistory = StockHistory::where('product_type', 'laptop')
            ->orderByDesc('created_at')
            ->take(50)
            ->get()
            ->map(fn ($h) => [
                'id' => $h->id,
                'action' => $h->action,
                'quantity_change' => $h->quantity_change,
                'stock_after' => $h->stock_after,
                'note' => $h->note,
                'date' => $h->created_at->format('M d, Y'),
                'time' => $h->created_at->format('h:i A'),
                'month' => $h->created_at->format('F Y'),
            ]);

        return Inertia::render('System/Laptop', [
            'laptops' => $laptops,
            'stockHistory' => $stockHistory,
            'stats' => [
                'total' => $laptops->count(),
                'inStock' => $laptops->where('availability_status', 'In Stock')->count(),
                'lowStock' => $laptops->where('stock', '<', 30)->count(),
                'avgRating' => round($laptops->avg('rating'), 1),
            ],
        ]);
    }

    public function storeLaptop(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'brand' => 'nullable|string|max:255',
            'sku' => 'nullable|string|max:255',
            'price' => 'required|numeric|min:0',
            'stock' => 'required|integer|min:0',
            'description' => 'nullable|string',
            'thumbnail' => 'nullable|url|max:2048',
        ]);

        $validated['availability_status'] = $validated['stock'] > 0 ? 'In Stock' : 'Out of Stock';
        $validated['api_id'] = Laptop::max('api_id') + 1;

        $laptop = Laptop::create($validated);

        StockHistory::create([
            'product_type' => 'laptop',
            'product_id' => $laptop->id,
            'action' => 'added',
            'quantity_change' => $validated['stock'],
            'stock_after' => $validated['stock'],
            'note' => "New laptop added: {$laptop->title}",
        ]);

        return redirect()->route('laptop')->with('success', 'Laptop added successfully.');
    }

    public function updateLaptop(Request $request, Laptop $laptop)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'brand' => 'nullable|string|max:255',
            'sku' => 'nullable|string|max:255',
            'price' => 'required|numeric|min:0',
            'stock' => 'required|integer|min:0',
            'description' => 'nullable|string',
            'thumbnail' => 'nullable|url|max:2048',
        ]);

        $oldStock = $laptop->stock;
        $validated['availability_status'] = $validated['stock'] > 0 ? 'In Stock' : 'Out of Stock';

        $laptop->update($validated);

        $stockDiff = $validated['stock'] - $oldStock;
        StockHistory::create([
            'product_type' => 'laptop',
            'product_id' => $laptop->id,
            'action' => 'updated',
            'quantity_change' => $stockDiff,
            'stock_after' => $validated['stock'],
            'note' => "Updated: {$laptop->title}" . ($stockDiff !== 0 ? " (stock " . ($stockDiff > 0 ? "+{$stockDiff}" : $stockDiff) . ")" : ""),
        ]);

        return redirect()->route('laptop')->with('success', 'Laptop updated successfully.');
    }

    public function checkoutLaptop(Request $request, Laptop $laptop)
    {
        $validated = $request->validate([
            'quantity' => 'required|integer|min:1|max:' . $laptop->stock,
        ]);

        $laptop->stock -= $validated['quantity'];

        if ($laptop->stock <= 0) {
            $laptop->stock = 0;
            $laptop->availability_status = 'Out of Stock';
        } elseif ($laptop->stock < 30) {
            $laptop->availability_status = 'Low Stock';
        }

        $laptop->save();

        StockHistory::create([
            'product_type' => 'laptop',
            'product_id' => $laptop->id,
            'action' => 'checkout',
            'quantity_change' => -$validated['quantity'],
            'stock_after' => $laptop->stock,
            'note' => "Sold {$validated['quantity']} unit(s) of {$laptop->title}",
        ]);

        return redirect()->route('laptop')->with('success', 'Checked out ' . $validated['quantity'] . ' unit(s).');
    }

    public function destroyLaptop(Laptop $laptop)
    {
        StockHistory::create([
            'product_type' => 'laptop',
            'product_id' => $laptop->id,
            'action' => 'deleted',
            'quantity_change' => -$laptop->stock,
            'stock_after' => 0,
            'note' => "Removed: {$laptop->title}",
        ]);

        $laptop->delete();

        return redirect()->route('laptop')->with('success', 'Laptop removed.');
    }

    // ── Mobile Accessories ───────────────────────────────────

    public function MobileAccessories()
    {
        $accessories = MobileAccessory::where('is_archived', false)->get();
        $stockHistory = StockHistory::where('product_type', 'accessory')
            ->orderByDesc('created_at')
            ->take(50)
            ->get()
            ->map(fn ($h) => [
                'id' => $h->id,
                'action' => $h->action,
                'quantity_change' => $h->quantity_change,
                'stock_after' => $h->stock_after,
                'note' => $h->note,
                'date' => $h->created_at->format('M d, Y'),
                'time' => $h->created_at->format('h:i A'),
                'month' => $h->created_at->format('F Y'),
            ]);

        return Inertia::render('System/MobileAccessories', [
            'accessories' => $accessories,
            'stockHistory' => $stockHistory,
            'stats' => [
                'total' => $accessories->count(),
                'inStock' => $accessories->where('availability_status', 'In Stock')->count(),
                'lowStock' => $accessories->where('stock', '<', 20)->count(),
                'avgRating' => round($accessories->avg('rating'), 1),
            ],
        ]);
    }

    public function storeAccessory(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'brand' => 'nullable|string|max:255',
            'sku' => 'nullable|string|max:255',
            'price' => 'required|numeric|min:0',
            'stock' => 'required|integer|min:0',
            'description' => 'nullable|string',
            'thumbnail' => 'nullable|url|max:2048',
        ]);

        $validated['availability_status'] = $validated['stock'] > 0 ? 'In Stock' : 'Out of Stock';
        $validated['api_id'] = MobileAccessory::max('api_id') + 1;

        $accessory = MobileAccessory::create($validated);

        StockHistory::create([
            'product_type' => 'accessory',
            'product_id' => $accessory->id,
            'action' => 'added',
            'quantity_change' => $validated['stock'],
            'stock_after' => $validated['stock'],
            'note' => "New accessory added: {$accessory->title}",
        ]);

        return redirect()->route('mobileaccessories')->with('success', 'Accessory added successfully.');
    }

    public function updateAccessory(Request $request, MobileAccessory $accessory)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'brand' => 'nullable|string|max:255',
            'sku' => 'nullable|string|max:255',
            'price' => 'required|numeric|min:0',
            'stock' => 'required|integer|min:0',
            'description' => 'nullable|string',
            'thumbnail' => 'nullable|url|max:2048',
        ]);

        $oldStock = $accessory->stock;
        $validated['availability_status'] = $validated['stock'] > 0 ? 'In Stock' : 'Out of Stock';

        $accessory->update($validated);

        $stockDiff = $validated['stock'] - $oldStock;
        StockHistory::create([
            'product_type' => 'accessory',
            'product_id' => $accessory->id,
            'action' => 'updated',
            'quantity_change' => $stockDiff,
            'stock_after' => $validated['stock'],
            'note' => "Updated: {$accessory->title}" . ($stockDiff !== 0 ? " (stock " . ($stockDiff > 0 ? "+{$stockDiff}" : $stockDiff) . ")" : ""),
        ]);

        return redirect()->route('mobileaccessories')->with('success', 'Accessory updated successfully.');
    }

    public function checkoutAccessory(Request $request, MobileAccessory $accessory)
    {
        $validated = $request->validate([
            'quantity' => 'required|integer|min:1|max:' . $accessory->stock,
        ]);

        $accessory->stock -= $validated['quantity'];

        if ($accessory->stock <= 0) {
            $accessory->stock = 0;
            $accessory->availability_status = 'Out of Stock';
        } elseif ($accessory->stock < 20) {
            $accessory->availability_status = 'Low Stock';
        }

        $accessory->save();

        StockHistory::create([
            'product_type' => 'accessory',
            'product_id' => $accessory->id,
            'action' => 'checkout',
            'quantity_change' => -$validated['quantity'],
            'stock_after' => $accessory->stock,
            'note' => "Sold {$validated['quantity']} unit(s) of {$accessory->title}",
        ]);

        return redirect()->route('mobileaccessories')->with('success', 'Checked out ' . $validated['quantity'] . ' unit(s).');
    }

    public function destroyAccessory(MobileAccessory $accessory)
    {
        StockHistory::create([
            'product_type' => 'accessory',
            'product_id' => $accessory->id,
            'action' => 'deleted',
            'quantity_change' => -$accessory->stock,
            'stock_after' => 0,
            'note' => "Removed: {$accessory->title}",
        ]);

        $accessory->delete();

        return redirect()->route('mobileaccessories')->with('success', 'Accessory removed.');
    }
}
