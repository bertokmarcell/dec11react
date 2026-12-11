<?php

namespace Database\Factories;

use App\Models\Kat;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Kat>
 */
class KatFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'katnev' => fake()->word(),
        ];
    }
}
