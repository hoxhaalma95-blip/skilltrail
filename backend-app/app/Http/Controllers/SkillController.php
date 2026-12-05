<?php
namespace App\Http\Controllers;
use App\Models\Activity;
use App\Models\Skill;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class SkillController extends Controller {
    private function mine(Request $r) {
        return Skill::where('user_id', $r->user()->id);
    }

    private function own(Request $r, Skill $skill): void {
        abort_if($skill->user_id !== $r->user()->id, 403);
    }

    public function index(Request $r) {
        return $this->mine($r)->orderBy('category')->orderBy('id')->get();
    }

    public function store(Request $r) {
        $data = $r->validate([
            'name' => 'required|string|max:80',
            'category' => 'required|string|max:40',
            'parent_id' => ['nullable', Rule::exists('skills', 'id')->where('user_id', $r->user()->id)],
        ]);
        $skill = Skill::create($data + ['user_id' => $r->user()->id]);
        return response()->json($skill, 201);
    }

    public function update(Request $r, Skill $skill) {
        $this->own($r, $skill);
        $data = $r->validate([
            'progress' => 'sometimes|integer|min:0|max:100',
            'notes' => 'sometimes|nullable|string|max:500',
        ]);
        $skill->update($data);
        if ($skill->wasChanged('progress')) Activity::bump($r->user()->id); // counts toward the streak
        return $skill;
    }

    public function destroy(Request $r, Skill $skill) {
        $this->own($r, $skill);
        $skill->delete();
        return response()->noContent();
    }

    public function next(Request $r) {
        $all = $this->mine($r)->get()->keyBy('id');
        $next = $all->filter(fn ($s) =>
            $s->progress < 100 &&
            (!$s->parent_id || ($all[$s->parent_id]->progress ?? 100) >= 100)
        )->sortByDesc('progress')->first();
        return response()->json($next);
    }
}
