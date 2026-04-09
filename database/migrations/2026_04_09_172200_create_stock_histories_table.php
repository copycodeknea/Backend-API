<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('stock_histories', function (Blueprint $table) {
            $table->id();
            $table->string('product_type'); // 'laptop' or 'accessory'
            $table->unsignedBigInteger('product_id');
            $table->string('action'); // 'added', 'checkout', 'updated', 'deleted'
            $table->integer('quantity_change')->default(0);
            $table->integer('stock_after')->default(0);
            $table->string('note')->nullable();
            $table->timestamps();

            $table->index(['product_type', 'product_id']);
            $table->index('created_at');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('stock_histories');
    }
};
