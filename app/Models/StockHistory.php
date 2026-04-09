<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class StockHistory extends Model
{
    protected $fillable = [
        'product_type',
        'product_id',
        'action',
        'quantity_change',
        'stock_after',
        'note',
    ];
}
