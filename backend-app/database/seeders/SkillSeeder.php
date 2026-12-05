<?php
namespace Database\Seeders;
use App\Models\Skill;
use Illuminate\Database\Seeder;

class SkillSeeder extends Seeder {
    public function run(): void {
        $make = fn ($n, $c, $p = null, $pr = 0) =>
            Skill::create(['name' => $n, 'category' => $c, 'parent_id' => $p?->id, 'progress' => $pr]);

        $web = $make('HTML & CSS', 'Foundations', null, 100);
        $js  = $make('JavaScript', 'Foundations', $web, 70);
        $make('Git & GitHub', 'Foundations', null, 60);

        $react = $make('React', 'Front-end', $js, 30);
        $make('TypeScript', 'Front-end', $js);
        $make('Next.js', 'Front-end', $react);

        $make('Laravel API', 'Backend', $js);
        $make('MySQL', 'Backend');

        $make('Calling AI APIs', 'AI', $react);
        $make('Streaming chat UI', 'AI', $react);
    }
}
