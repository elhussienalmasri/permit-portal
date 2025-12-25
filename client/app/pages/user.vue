<script setup>
import { ref, onMounted } from "vue";
import { useAuth } from "../../composables/useAuth.js";

const { fetchUser, user } = useAuth(); // get logged-in user info

const applications = ref([]);
const loading = ref(true);

const fetchUserApplications = async () => {
  try {
    // Fetch current user info
    await fetchUser();

    // Fetch all applications
    const res = await $fetch("/api/applications");
    const allApplications = Array.isArray(res) ? res : [];

    // Filter applications by current user's email
    applications.value = allApplications.filter(
      (app) => app.applicant_email === user.value?.email
    );
  } catch (error) {
    console.error("Error fetching applications", error);
    applications.value = [];
  } finally {
    loading.value = false;
  }
};

onMounted(fetchUserApplications);
</script>

<template>
  <div class="min-h-screen">
    <div class="max-w-7xl mx-auto p-4 mt-6">
      <div v-if="loading" class="text-center py-10">
        Loading your applications...
      </div>

      <ApplicationsNotFound v-else-if="applications.length === 0" />

      <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <ApplicationOverviewCard
          v-for="app in applications"
          :key="app._id"
          :application="app"
          readonly
        />
      </div>
    </div>
  </div>
</template>
