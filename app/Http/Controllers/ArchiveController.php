<?php

namespace App\Http\Controllers;

use App\Models\Laptop;
use App\Models\MobileAccessory;
use App\Models\StockHistory;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Inertia\Inertia;

class ArchiveController extends Controller
{
    public function index()
    {
        $archivedLaptops = Laptop::where('is_archived', true)->get()->map(fn($l) => [
            'id' => $l->id,
            'title' => $l->title,
            'brand' => $l->brand,
            'sku' => $l->sku,
            'price' => $l->price,
            'stock' => $l->stock,
            'thumbnail' => $l->thumbnail,
            'type' => 'laptop',
            'availability_status' => $l->availability_status,
            'archived_at' => $l->archived_at?->format('M d, Y h:i A'),
            'archived_ago' => $l->archived_at?->diffForHumans(),
        ]);

        $archivedAccessories = MobileAccessory::where('is_archived', true)->get()->map(fn($a) => [
            'id' => $a->id,
            'title' => $a->title,
            'brand' => $a->brand,
            'sku' => $a->sku,
            'price' => $a->price,
            'stock' => $a->stock,
            'thumbnail' => $a->thumbnail,
            'type' => 'accessory',
            'availability_status' => $a->availability_status,
            'archived_at' => $a->archived_at?->format('M d, Y h:i A'),
            'archived_ago' => $a->archived_at?->diffForHumans(),
        ]);

        $archivedItems = $archivedLaptops->concat($archivedAccessories)
            ->sortByDesc('archived_at')
            ->values();

        // Stats
        $totalArchived = $archivedItems->count();
        $archivedLaptopCount = $archivedLaptops->count();
        $archivedAccessoryCount = $archivedAccessories->count();
        $archivedValue = $archivedItems->sum(fn($i) => $i['price'] * $i['stock']);

        return Inertia::render('Archive', [
            'archivedItems' => $archivedItems,
            'stats' => [
                'totalArchived' => $totalArchived,
                'archivedLaptops' => $archivedLaptopCount,
                'archivedAccessories' => $archivedAccessoryCount,
                'archivedValue' => round($archivedValue, 2),
            ],
        ]);
    }

    public function archiveLaptop(Laptop $laptop)
    {
        $laptop->update([
            'is_archived' => true,
            'archived_at' => Carbon::now(),
        ]);

        StockHistory::create([
            'product_type' => 'laptop',
            'product_id' => $laptop->id,
            'action' => 'updated',
            'quantity_change' => 0,
            'stock_after' => $laptop->stock,
            'note' => "Archived: {$laptop->title}",
        ]);

        return redirect()->back()->with('success', 'Laptop archived successfully.');
    }

    public function archiveAccessory(MobileAccessory $accessory)
    {
        $accessory->update([
            'is_archived' => true,
            'archived_at' => Carbon::now(),
        ]);

        StockHistory::create([
            'product_type' => 'accessory',
            'product_id' => $accessory->id,
            'action' => 'updated',
            'quantity_change' => 0,
            'stock_after' => $accessory->stock,
            'note' => "Archived: {$accessory->title}",
        ]);

        return redirect()->back()->with('success', 'Accessory archived successfully.');
    }

    public function restoreLaptop(Laptop $laptop)
    {
        $laptop->update([
            'is_archived' => false,
            'archived_at' => null,
        ]);

        StockHistory::create([
            'product_type' => 'laptop',
            'product_id' => $laptop->id,
            'action' => 'updated',
            'quantity_change' => 0,
            'stock_after' => $laptop->stock,
            'note' => "Restored from archive: {$laptop->title}",
        ]);

        return redirect()->route('archive')->with('success', 'Laptop restored successfully.');
    }

    public function restoreAccessory(MobileAccessory $accessory)
    {
        $accessory->update([
            'is_archived' => false,
            'archived_at' => null,
        ]);

        StockHistory::create([
            'product_type' => 'accessory',
            'product_id' => $accessory->id,
            'action' => 'updated',
            'quantity_change' => 0,
            'stock_after' => $accessory->stock,
            'note' => "Restored from archive: {$accessory->title}",
        ]);

        return redirect()->route('archive')->with('success', 'Accessory restored successfully.');
    }

    public function destroyLaptop(Laptop $laptop)
    {
        StockHistory::create([
            'product_type' => 'laptop',
            'product_id' => $laptop->id,
            'action' => 'deleted',
            'quantity_change' => -$laptop->stock,
            'stock_after' => 0,
            'note' => "Permanently deleted: {$laptop->title}",
        ]);

        $laptop->delete();

        return redirect()->route('archive')->with('success', 'Laptop permanently deleted.');
    }

    public function destroyAccessory(MobileAccessory $accessory)
    {
        StockHistory::create([
            'product_type' => 'accessory',
            'product_id' => $accessory->id,
            'action' => 'deleted',
            'quantity_change' => -$accessory->stock,
            'stock_after' => 0,
            'note' => "Permanently deleted: {$accessory->title}",
        ]);

        $accessory->delete();

        return redirect()->route('archive')->with('success', 'Accessory permanently deleted.');
    }
}
