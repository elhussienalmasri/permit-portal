<script setup>
import { Plus } from "lucide-vue-next";
import { useAuth } from "../composables/useAuth";
import { useRouter } from "vue-router";

const { user, logout, hasApps } = useAuth();

const router = useRouter();

const handleLogout = async () => {
  try {
    await logout(); //  clears cookie + user state
    router.push("/login");
  } catch (err) {
    console.error("Logout failed:", err);
    alert("Logout failed. Please try again.");
  }
};
</script>

<template>
  <header class="bg-base-300 border-b border-base-content/10">
    <div class="mx-auto max-w-6xl p-4 flex justify-between items-center">
      <!-- Logo -->
      <NuxtLink
        to="/"
        class="text-3xl font-bold text-primary font-mono tracking-tight cursor-pointer hover:opacity-90 transition-opacity"
      >
        Portal
      </NuxtLink>

      <!-- Buttons / User Info -->
      <div class="flex items-center gap-4">
        <!-- Apply Button: always visible -->
        <NuxtLink
          :to="user?.is_admin ? '/review' : '/apply'"
          class="flex items-center gap-2 px-4 py-2 rounded-md bg-primary text-white font-medium hover:bg-primary/90 transition-colors"
        >
          <Plus class="w-5 h-5" />
          <span>{{ user?.is_admin ? "Review" : "Apply" }}</span>
        </NuxtLink>

        <!-- Apps link only if user has applications -->
        <NuxtLink
          v-if="user && hasApps"
          to="/user"
          class="px-4 py-2 rounded-md border border-primary text-primary font-medium hover:bg-primary/10 transition-colors"
        >
          Apps
        </NuxtLink>

        <!-- Username with Logout dropdown -->
        <template v-if="user">
          <div class="relative group">
            <!-- Username -->
            <span class="font-medium text-primary cursor-pointer px-2 py-1">
              {{ user?.name }}
            </span>

            <!-- Dropdown -->
            <div
              class="absolute right-0 mt-3 w-36 bg-base-100 border border-base-content/20 rounded-lg shadow-lg opacity-0 invisible group-hover:visible group-hover:opacity-100 transition-all"
            >
              <!-- Pointer / triangle -->
              <div
                class="absolute -top-2 right-4 w-3 h-3 bg-base-100 rotate-45 border-t border-l border-base-content/20"
              ></div>

              <!-- Logout button -->
              <button
                @click="handleLogout"
                class="w-full text-left block px-4 py-2 hover:bg-base-200 rounded-md cursor-pointer"
              >
                Logout
              </button>
            </div>
          </div>
        </template>

        <!-- Login button  -->
        <template v-else>
          <NuxtLink
            to="/login"
            class="px-4 py-2 rounded-md border border-primary text-primary font-medium hover:bg-primary/10 transition-colors"
          >
            Login
          </NuxtLink>
        </template>
      </div>
    </div>
  </header>
</template>
