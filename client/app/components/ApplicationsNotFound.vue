<script setup>
import { useRouter } from "vue-router";
import { FileTextIcon } from "lucide-vue-next";

const router = useRouter();
const goCreate = () => router.push("/apply");
</script>

<template>
  <div
    class="flex flex-col items-center justify-center py-16 space-y-6 max-w-md mx-auto text-center"
  >
    <div class="bg-primary/10 rounded-full p-8">
      <FileTextIcon class="size-10 text-primary" />
    </div>
    <h3 class="text-2xl font-bold">No applications yet</h3>
    <p class="text-base-content/70">
      Ready to submit your first application? Start by creating one now.
    </p>
    <button @click="goCreate" class="btn btn-primary">
      Create Application
    </button>
  </div>
</template>
