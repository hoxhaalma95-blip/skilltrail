<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void {
        Schema::create('skills', function (Blueprint $t) {
            $t->id();
            $t->foreignId('user_id')->nullable()->constrained()->cascadeOnDelete();
            $t->string('name', 80);
            $t->string('category', 40);
            $t->foreignId('parent_id')->nullable()->constrained('skills')->nullOnDelete();
            $t->unsignedTinyInteger('progress')->default(0);
            $t->string('notes', 500)->nullable();
            $t->timestamps();
        });
    }
    public function down(): void { Schema::dropIfExists('skills'); }
};
