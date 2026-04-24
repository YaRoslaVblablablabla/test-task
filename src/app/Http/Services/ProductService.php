<?php

namespace App\Http\Services;

use App\Http\Resources\ProductResource;
use App\Models\Product;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;

class ProductService
{
    public function catalogHandler(array $data): AnonymousResourceCollection
    {
        $query = Product::select(['id', 'name', 'description', 'price', 'category_id'])->orderBy('created_at', 'desc');

        if (isset($data['category']) && $data['category'] > 0) {
            $query->where('category_id', $data['category']);
        }

        if (isset($data['search']) && mb_strlen(trim($data['search'])) > 0) {
            $search = trim($data['search']);
            $query->where(function ($q) use ($search) {
                $q->where('name', 'LIKE', "%{$search}%");
            });
        }

        $products = $query->paginate(10);
        return ProductResource::collection($products);
    }
}
