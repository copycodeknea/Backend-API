<?php

namespace Database\Seeders;

use App\Models\MobileAccessory;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Http;

class MobileAccessorySeeder extends Seeder
{
    public function run(): void
    {
        $response = Http::get('https://dummyjson.com/products/category/mobile-accessories');

        if ($response->failed()) {
            $this->command->error('Failed to fetch mobile accessories from API.');
            return;
        }

        $products = $response->json('products', []);

        foreach ($products as $product) {
            MobileAccessory::updateOrCreate(
                ['api_id' => $product['id']],
                [
                    'title' => $product['title'],
                    'description' => $product['description'] ?? null,
                    'brand' => $product['brand'] ?? null,
                    'sku' => $product['sku'] ?? null,
                    'price' => $product['price'],
                    'discount_percentage' => $product['discountPercentage'] ?? 0,
                    'rating' => $product['rating'] ?? 0,
                    'stock' => $product['stock'] ?? 0,
                    'availability_status' => $product['availabilityStatus'] ?? 'In Stock',
                    'thumbnail' => $product['thumbnail'] ?? null,
                    'images' => $product['images'] ?? [],
                    'tags' => $product['tags'] ?? [],
                    'warranty_information' => $product['warrantyInformation'] ?? null,
                    'shipping_information' => $product['shippingInformation'] ?? null,
                    'return_policy' => $product['returnPolicy'] ?? null,
                ]
            );
        }

        $this->command->info('Seeded ' . count($products) . ' mobile accessories from DummyJSON API.');
    }
}
