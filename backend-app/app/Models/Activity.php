<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;

class Activity extends Model {
    protected $fillable = ['user_id', 'date', 'count'];

    // Logs one unit of learning activity for today.
    public static function bump(int $userId): void {
        $row = self::firstOrCreate(
            ['user_id' => $userId, 'date' => now()->toDateString()],
            ['count' => 0]
        );
        $row->increment('count');
    }
}
