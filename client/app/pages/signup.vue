<template>
  <div class="h-screen w-full">
    <div class="flex justify-center items-center mt-20 mx-3">
      <div
        class="w-full max-w-md p-8 space-y-6 bg-black/60 rounded-lg shadow-md"
      >
        <h1 class="text-center text-white text-2xl font-bold mb-4">Sign Up</h1>

        <form class="space-y-4" @submit.prevent="handleSignUp">
          <!-- Email -->
          <div>
            <label for="email" class="text-sm font-medium text-gray-300 block">
              Email
            </label>
            <input
              id="email"
              type="email"
              v-model="email"
              :disabled="isSigningUp"
              placeholder="you@example.com"
              class="w-full px-3 py-2 mt-1 border border-gray-700 rounded-md bg-transparent text-white focus:outline-none focus:ring disabled:opacity-60"
            />
          </div>

          <!-- Username -->
          <div>
            <label
              for="username"
              class="text-sm font-medium text-gray-300 block"
            >
              Username
            </label>
            <input
              id="username"
              type="text"
              v-model="username"
              :disabled="isSigningUp"
              placeholder="johndoe"
              class="w-full px-3 py-2 mt-1 border border-gray-700 rounded-md bg-transparent text-white focus:outline-none focus:ring disabled:opacity-60"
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
              :disabled="isSigningUp"
              placeholder="••••••••"
              class="w-full px-3 py-2 mt-1 border border-gray-700 rounded-md bg-transparent text-white focus:outline-none focus:ring disabled:opacity-60"
            />
          </div>

          <!-- Button -->
          <button
            type="submit"
            :disabled="isSigningUp"
            class="w-full py-2 bg-red-600 text-white font-semibold rounded-md hover:bg-red-700 cursor-pointer disabled:cursor-not-allowed disabled:opacity-60"
          >
            {{ isSigningUp ? "Signing up..." : "Sign Up" }}
          </button>
        </form>

        <div class="text-center text-gray-400">
          Already a member?
          <NuxtLink to="/login" class="text-red-500 hover:underline">
            Sign in
          </NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";

const email = ref("");
const username = ref("");
const password = ref("");
const isSigningUp = ref(false);

const router = useRouter();

const handleSignUp = async () => {
  if (isSigningUp.value) return;

  isSigningUp.value = true;

  try {
    const { error } = await useFetch("/api/signup", {
      method: "POST",
      body: {
        email: email.value,
        password: password.value,
        name: username.value,
      },
    });

    if (error.value) {
      console.error("Signup failed:", error.value.data.message);
      alert(error.value.data.message);
      return;
    }

    router.push("/login");
  } catch (err) {
    console.error("Signup error:", err);
  } finally {
    isSigningUp.value = false;
  }
};
</script>
