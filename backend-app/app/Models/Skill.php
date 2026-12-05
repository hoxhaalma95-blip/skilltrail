<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;

class Skill extends Model {
    protected $fillable = ['user_id', 'name', 'category', 'parent_id', 'progress', 'notes'];

    // Every new account starts with this example tree.
    public static function createStarterFor(int $userId): void {
        $make = fn ($n, $c, $p = null, $pr = 0) => self::create([
            'user_id' => $userId, 'name' => $n, 'category' => $c,
            'parent_id' => $p?->id, 'progress' => $pr,
        ]);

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
