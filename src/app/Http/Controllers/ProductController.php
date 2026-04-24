<?php

namespace App\Http\Controllers;

use App\Http\Requests\Product\FilterRequest;
use App\Http\Requests\Product\StoreRequest;
use App\Models\Product;
use App\Http\Resources\ProductResource;
use App\Http\Requests\Product\UpdateRequest;
use App\Http\Services\ProductService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;
use Illuminate\Support\Facades\Log;

class ProductController extends Controller
{
    public function __construct(private ProductService $service) {}

    public function index(FilterRequest $request): AnonymousResourceCollection
    {
        $data = $request->validated();
        return $this->service->catalogHandler($data);
    }

    public function store(StoreRequest $request): ProductResource
    {
        $product = Product::create($request->validated());
        return new ProductResource($product);
    }

    public function show(Product $product): ProductResource
    {
        return new ProductResource($product);
    }

    public function edit(UpdateRequest $request, Product $product): ProductResource
    {
        $product->update($request->validated());
        return new ProductResource($product);
    }

    public function delete(Product $product): JsonResponse
    {
        $product->delete();
        return response()->json(['status' => 'success']);
    }
}
