<?php

namespace Database\Factories;

use App\Models\Product;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Product>
 */
class ProductFactory extends Factory
{
    protected $model = Product::class;

    public function definition(): array
    {
        return [
            'name' => $this->faker->words(3, true),
            'description' => $this->faker->optional(0.7)->paragraph(), // 70% шанс что описание будет не null
            'category_id' => rand(1, 4), // Создаст категорию "на лету" или возьмет существующую
            'price' => $this->faker->randomFloat(2, 10, 5000), // от 10.00 до 5000.00
        ];
    }
}
