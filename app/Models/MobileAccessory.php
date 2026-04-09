<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class MobileAccessory extends Model
{
    protected $fillable = [
        'api_id', 'title', 'description', 'brand', 'sku',
        'price', 'discount_percentage', 'rating', 'stock',
        'availability_status', 'thumbnail', 'images', 'tags',
        'warranty_information', 'shipping_information', 'return_policy',
        'is_archived', 'archived_at',
    ];

    protected $casts = [
        'images' => 'array',
        'tags' => 'array',
        'price' => 'decimal:2',
        'discount_percentage' => 'decimal:2',
        'rating' => 'decimal:2',
        'is_archived' => 'boolean',
        'archived_at' => 'datetime',
    ];
}
