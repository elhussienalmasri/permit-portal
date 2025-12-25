<script setup>
import { ref, computed, watch } from "vue";

const props = defineProps({
  application: { type: Object, required: true },
  readonly: { type: Boolean, default: false },
});

const statusOptions = ["Pending", "Approved", "Rejected"];
const selectedStatus = ref("Pending");
const description = ref("");
const loading = ref(false);

// User editable if Pending
const canUserEdit = ref(false);

watch(
  () => props.application,
  (app) => {
    if (!app) return;
    selectedStatus.value = app.application_status || "Pending";
    description.value = app.description || "";
    canUserEdit.value = props.readonly && selectedStatus.value === "Pending";
  },
  { immediate: true }
);

const statusBgClass = computed(() => {
  switch (selectedStatus.value) {
    case "Approved":
      return "bg-success";
    case "Rejected":
      return "bg-error";
    default:
      return "bg-warning text-black";
  }
});

const formatDate = (dateString) => {
  if (!dateString) return "-";
  const date = new Date(dateString);
  return `${String(date.getDate()).padStart(2, "0")}/${String(
    date.getMonth() + 1
  ).padStart(2, "0")}/${date.getFullYear()}`;
};

// Handle update for both admin and user
const handleSubmit = async () => {
  if (loading.value || (!canUserEdit.value && props.readonly)) return;

  loading.value = true;
  try {
    const updated = await $fetch(`/api/applications/${props.application._id}`, {
      method: "PATCH",
      body: {
        application_status: selectedStatus.value,
        description: description.value,
      },
    });

    // Update local application data with server response
    Object.assign(props.application, updated);

    alert(
      props.readonly
        ? "Application updated successfully!"
        : "Application reviewed successfully!"
    );

    // Now watch() will recalc canUserEdit automatically
  } catch (error) {
    console.error("Update failed", error);
    alert("Failed to submit update");
  } finally {
    loading.value = false;
  }
};

const buttonText = computed(() => {
  if (!props.readonly) return "Review Form";
  return selectedStatus.value === "Pending"
    ? "Update Your Application"
    : "Application Already Reviewed";
});

const buttonDisabled = computed(
  () => loading.value || (props.readonly && !canUserEdit.value)
);
</script>

<template>
  <div
    class="card bg-base-100 hover:shadow-lg transition-all duration-200 border-t-4 border-[#00FF9D]"
    data-theme="forest"
  >
    <div class="card-body space-y-4">
      <!-- Name / Email / Permit -->
      <div>
        <p class="text-sm font-semibold text-base-content/70">Name</p>
        <p>{{ application.applicant_name }}</p>
      </div>
      <div>
        <p class="text-sm font-semibold text-base-content/70">Email</p>
        <p>{{ application.applicant_email }}</p>
      </div>
      <div>
        <p class="text-sm font-semibold text-base-content/70">Permit Type</p>
        <p>{{ application.permit_type }}</p>
      </div>

      <!-- Status -->
      <div>
        <p class="text-sm font-semibold text-base-content/70">Status</p>
        <select
          v-if="!props.readonly"
          v-model="selectedStatus"
          class="select w-full rounded-xl text-white"
          :class="statusBgClass"
        >
          <option v-for="option in statusOptions" :key="option" :value="option">
            {{ option }}
          </option>
        </select>
        <div
          v-else
          class="px-4 py-2 rounded-xl text-white w-full text-center"
          :class="statusBgClass"
        >
          {{ selectedStatus }}
        </div>
      </div>

      <!-- Description -->
      <div>
        <p class="text-sm font-semibold text-base-content/70">Description</p>
        <textarea
          v-if="canUserEdit"
          v-model="description"
          class="textarea textarea-bordered w-full rounded-xl resize-none"
          rows="2"
        />
        <p v-else class="bg-base-200 p-3 rounded-xl min-h-[48px]">
          {{ description || "No description provided" }}
        </p>
      </div>

      <!-- Submitted Date -->
      <div class="flex justify-end">
        <span class="text-base text-base-content/60">{{
          formatDate(application.submitted_at)
        }}</span>
      </div>

      <!-- Button -->
      <div class="relative">
        <button
          class="btn w-full transition-all duration-200"
          :class="{
            'bg-green-600 hover:bg-green-700 text-white': canUserEdit,
            'bg-green-800 cursor-not-allowed':
              buttonDisabled && selectedStatus !== 'Pending',
            'text-green-200': buttonDisabled && selectedStatus !== 'Pending',
            'btn-primary': !props.readonly && !canUserEdit,
          }"
          :disabled="buttonDisabled"
          @click="handleSubmit"
        >
          {{ buttonText }}
        </button>
        <div
          v-if="loading"
          class="absolute inset-0 bg-white/20 flex items-center justify-center rounded-xl text-black font-semibold"
        >
          Updating...
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.card-body p {
  margin: 0;
}
</style>
