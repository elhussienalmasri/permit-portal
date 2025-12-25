<script setup>
import { ref, reactive, onMounted } from "vue";
import { useRouter } from "vue-router";
import { useAuth } from "../composables/useAuth";

const { fetchUser } = useAuth();
const router = useRouter();

const applications = ref([]);
const loading = ref(true);
const toasts = ref([]);

// Local reactive user object (not a ref)
const user = reactive({});

// Show toast function
const showToast = (message, type = "success") => {
  const id = Date.now();
  toasts.value.push({ id, message, type });

  setTimeout(() => {
    toasts.value = toasts.value.filter((t) => t.id !== id);
  }, 3000);
};

// Fetch applications (only for admins)
const fetchApplications = async () => {
  try {
    const res = await $fetch("/api/applications");

    if (res.error) {
      showToast(res.message, "error");
      applications.value = [];
    } else {
      applications.value = res;
    }
  } catch (error) {
    console.error("Error fetching applications", error);
    showToast("Failed to load applications", "error");
  } finally {
    loading.value = false;
  }
};

onMounted(async () => {
  try {
    // Fetch user and copy properties to local reactive object
    const fetchedUser = await fetchUser();
    if (!fetchedUser) {
      router.push("/login"); // redirect if not logged in
      return;
    }

    Object.assign(user, fetchedUser);

    // Check if admin
    if (!user.is_admin) {
      router.push("/"); // redirect non-admins
      return;
    }

    // Fetch applications for admin
    fetchApplications();
  } catch (err) {
    console.error(err);
    router.push("/"); // redirect on error
  }
});
</script>

<template>
  <div class="min-h-screen relative">
    <div class="max-w-7xl mx-auto p-4 mt-6">
      <div v-if="loading" class="text-center text-primary py-10">
        Loading applications...
      </div>

      <ApplicationsNotFound v-else-if="applications.length === 0" />

      <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <ApplicationOverviewCard
          v-for="app in applications"
          :key="app._id"
          :application="app"
          :applications="applications"
          @toast="showToast"
        />
      </div>
    </div>

    <!-- Toasts -->
    <div class="fixed bottom-4 right-4 flex flex-col gap-2 z-50">
      <div
        v-for="toast in toasts"
        :key="toast.id"
        :class="[
          'toast',
          toast.type === 'success' ? 'toast-success' : 'toast-error',
        ]"
      >
        <div class="alert">
          <span>{{ toast.message }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.toast {
  animation: slide-in 0.3s ease;
}
@keyframes slide-in {
  0% {
    opacity: 0;
    transform: translateY(20px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
