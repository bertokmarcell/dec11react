<?php

namespace Database\Factories;

use App\Models\Ingatlan;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Ingatlan>
 */
class IngatlanFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
                'kat_id' => fake()->numberBetween(1,4),
                'leiras' => fake()->sentence(),
                'datum' => fake()->date(),
                'teher' => fake()->boolean(20),
                'ar' => fake()->numberBetween(10000000,50000000),
                'kep' => fake()->sentence(),
            //#[Fillable(['kat_id', 'leiras', 'datum','teher','ar','kep'])]
        ];
    }
}
