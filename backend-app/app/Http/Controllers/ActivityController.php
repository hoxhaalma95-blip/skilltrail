<?php
namespace App\Http\Controllers;
use App\Models\Activity;
use Carbon\Carbon;
use Illuminate\Http\Request;

class ActivityController extends Controller {
    public function index(Request $r) {
        $uid = $r->user()->id;

        $days = Activity::where('user_id', $uid)
            ->where('date', '>=', now()->subDays(181)->toDateString())
            ->orderBy('date')->get(['date', 'count']);

        $all = Activity::where('user_id', $uid)->orderBy('date')->pluck('date')->all();
        $set = array_flip($all);

        // Current streak: counts back from today (or yesterday if today has no activity yet).
        $current = 0;
        $d = now()->startOfDay();
        if (!isset($set[$d->toDateString()])) $d->subDay();
        while (isset($set[$d->toDateString()])) { $current++; $d->subDay(); }

        // Longest streak ever.
        $longest = 0; $run = 0; $prev = null;
        foreach ($all as $s) {
            $c = Carbon::parse($s);
            $run = ($prev && $prev->copy()->addDay()->isSameDay($c)) ? $run + 1 : 1;
            $longest = max($longest, $run);
            $prev = $c;
        }

        return response()->json([
            'days' => $days,
            'current' => $current,
            'longest' => $longest,
            'today' => isset($set[now()->toDateString()]),
        ]);
    }

    // Manual "I learned today" check-in.
    public function store(Request $r) {
        Activity::bump($r->user()->id);
        return $this->index($r);
    }
}
