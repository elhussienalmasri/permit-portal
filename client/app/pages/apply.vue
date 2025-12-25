<template>
  <div class="min-h-screen bg-base-200" data-theme="forest">
    <div class="container mx-auto px-4 py-8">
      <div class="max-w-2xl mx-auto">
        <button
          class="btn btn-ghost mb-6 flex items-center gap-2"
          @click="$router.push('/')"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="w-5 h-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M19 12H5m7-7l-7 7 7 7"
            />
          </svg>
          Back
        </button>

        <div class="card bg-base-100">
          <div class="card-body">
            <h2 class="card-title text-2xl mb-4">Create New Application</h2>

            <form @submit.prevent="handleSubmit">
              <!-- Applicant Name -->
              <div class="form-control mb-4">
                <label class="label"
                  ><span class="label-text ml-2">Applicant Name</span></label
                >
                <input
                  type="text"
                  class="input input-bordered w-full"
                  v-model="applicant_name"
                  placeholder="Enter full name"
                />
              </div>

              <!-- Applicant Email -->
              <div class="form-control mb-4">
                <label class="label"
                  ><span class="label-text ml-2">Applicant Email</span></label
                >
                <input
                  type="email"
                  class="input input-bordered w-full"
                  v-model="applicant_email"
                  placeholder="Enter email address"
                />
              </div>

              <!-- Permit Type -->
              <div class="form-control mb-4">
                <label class="label"
                  ><span class="label-text ml-2">Permit Type</span></label
                >
                <input
                  type="text"
                  class="input input-bordered w-full"
                  v-model="permit_type"
                  placeholder="Type of permit"
                />
              </div>

              <!-- Application Notes -->
              <div class="form-control mb-4">
                <label class="label"
                  ><span class="label-text ml-2">Notes</span></label
                >
                <textarea
                  class="textarea textarea-bordered w-full h-32"
                  v-model="application_notes"
                  placeholder="Optional notes..."
                ></textarea>
              </div>

              <div class="card-actions justify-end">
                <button
                  type="submit"
                  class="btn btn-primary"
                  :disabled="loading"
                >
                  {{ loading ? "Creating..." : "Create Application" }}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.toast {
  position: fixed;
  bottom: 2rem;
  right: 2rem;
  z-index: 9999;
}
.toast-success .alert {
  background-color: #16a34a;
  color: white;
}
.toast-error .alert {
  background-color: #dc2626;
  color: white;
}
</style>

<script setup lang="ts">
import { ref, watch } from "vue";
import { useRouter } from "vue-router";
import { useAuth } from "../composables/useAuth";

const { user } = useAuth(); // get logged-in user

// Form fields
const applicant_name = ref("");
const applicant_email = ref("");
const permit_type = ref("");
const application_notes = ref("");
const loading = ref(false);

const router = useRouter();

// Pre-fill name & email when user data is available, but allow editing
watch(
  user,
  (newUser) => {
    if (newUser) {
      // Only set initial value if the field is empty
      if (!applicant_name.value) applicant_name.value = newUser.name || "";
      if (!applicant_email.value) applicant_email.value = newUser.email || "";
    }
  },
  { immediate: true }
);

const handleSubmit = async () => {
  if (
    !applicant_name.value.trim() ||
    !applicant_email.value.trim() ||
    !permit_type.value.trim()
  ) {
    alert("Please fill all required fields");
    return;
  }

  loading.value = true;

  try {
    const { data, error } = await useFetch("/api/apply", {
      method: "POST",
      body: {
        applicant_name: applicant_name.value,
        applicant_email: applicant_email.value,
        permit_type: permit_type.value,
        description: application_notes.value,
      },
    });

    if (error.value) {
      console.error(
        "Application failed:",
        error.value.data?.message || error.value
      );
      alert(error.value.data?.message || "Application submission failed");
      return;
    }

    alert("Application submitted successfully!");
    router.push("/user"); // redirect after submission
  } catch (err) {
    console.error(err);
    alert("Application submission failed");
  } finally {
    loading.value = false;
  }
};
</script>
