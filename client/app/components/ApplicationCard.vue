<script setup>
import { defineProps, computed } from "vue";

const props = defineProps({
  application: {
    type: Object,
    required: true,
  },
});

/**
 * Read status from backend safely
 * CHANGE `application_status` IF YOUR FIELD NAME IS DIFFERENT
 */
const selectedStatus = computed(() => {
  const raw =
    props.application.application_status ??
    props.application.status ??
    "pending";

  return raw.toString().toLowerCase();
});

/**
 * Full-width background classes (NO inline-block)
 */
const statusBgClass = computed(() => {
  switch (selectedStatus.value) {
    case "approved":
      return "bg-success text-white px-2 py-1 rounded w-full";
    case "rejected":
      return "bg-error text-white px-2 py-1 rounded w-full";
    default:
      return "bg-warning text-black px-2 py-1 rounded w-full";
  }
});
</script>

<template>
  <div
    class="card bg-base-100 hover:shadow-lg transition-all duration-200 border-t-4 border-[#00FF9D]"
  >
    <div class="card-body space-y-2">
      <!-- Name -->
      <div>
        <p class="text-sm font-semibold text-base-content/70">Name</p>
        <p class="text-base">{{ application.applicant_name }}</p>
      </div>

      <!-- Email -->
      <div>
        <p class="text-sm font-semibold text-base-content/70">Email</p>
        <p class="text-base">{{ application.applicant_email }}</p>
      </div>

      <!-- Permit Type -->
      <div>
        <p class="text-sm font-semibold text-base-content/70">Permit Type</p>
        <p class="text-base">{{ application.permit_type }}</p>
      </div>

      <!-- Status (FULL WIDTH) -->
      <div>
        <p class="text-sm font-semibold text-base-content/70">Status</p>
        <p :class="statusBgClass" class="text-center font-medium">
          {{ selectedStatus }}
        </p>
      </div>

      <!-- Submitted At -->
      <div>
        <p class="text-sm font-semibold text-base-content/70">Submitted At</p>
        <p class="text-base">
          {{ new Date(application.submitted_at).toLocaleString() }}
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.card-body p {
  margin: 0;
}
</style>
