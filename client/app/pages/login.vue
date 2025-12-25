<template>
  <div class="h-screen w-full">
    <div class="flex justify-center items-center mt-20 mx-3">
      <div
        class="w-full max-w-md p-8 space-y-6 bg-black/60 rounded-lg shadow-md"
      >
        <h1 class="text-center text-white text-2xl font-bold mb-4">Login</h1>

        <form class="space-y-4" @submit.prevent="handleLogin">
          <!-- Email -->
          <div>
            <label for="email" class="text-sm font-medium text-gray-300 block">
              Email
            </label>
            <input
              id="email"
              type="email"
              v-model="email"
              :disabled="isLoggingIn"
              class="w-full px-3 py-2 mt-1 border border-gray-700 rounded-md bg-transparent text-white focus:outline-none focus:ring disabled:opacity-60"
              placeholder="you@example.com"
            />
          </div>

          <!-- Password -->
          <div>
            <label
              for="password"
              class="text-sm font-medium text-gray-300 block"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              v-model="password"
              :disabled="isLoggingIn"
              class="w-full px-3 py-2 mt-1 border border-gray-700 rounded-md bg-transparent text-white focus:outline-none focus:ring disabled:opacity-60"
              placeholder="••••••••"
            />
          </div>

          <!-- Button -->
          <button
            type="submit"
            :disabled="isLoggingIn"
            class="w-full py-2 bg-red-600 text-white font-semibold rounded-md hover:bg-red-700 cursor-pointer disabled:cursor-not-allowed disabled:opacity-60"
          >
            {{ isLoggingIn ? "Logging in..." : "Login" }}
          </button>
        </form>

        <div class="text-center text-gray-400">
          Don't have an account?
          <NuxtLink to="/signup" class="text-red-500 hover:underline">
            Sign Up
          </NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { useAuth } from "../composables/useAuth";

const email = ref("");
const password = ref("");

const router = useRouter();
const { fetchUser } = useAuth();
const { login, isLoggingIn } = useAuth();

const handleLogin = async () => {
  await login(email.value, password.value);
};
</script>
