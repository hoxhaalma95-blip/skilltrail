<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void {
        Schema::create('activities', function (Blueprint $t) {
            $t->id();
            $t->foreignId('user_id')->constrained()->cascadeOnDelete();
            $t->date('date');
            $t->unsignedSmallInteger('count')->default(0);
            $t->timestamps();
            $t->unique(['user_id', 'date']);
        });
    }
    public function down(): void { Schema::dropIfExists('activities'); }
};
