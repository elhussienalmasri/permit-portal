<script setup>
import { useAuth } from "../composables/useAuth";

const { fetchUser } = useAuth();
await fetchUser(); // fetch before page render
const route = useRoute();

const metaMap = {
  "/": {
    title: "Permit Portal",
    description:
      "Permit Request Service Portal allows users to submit, track, and manage permit applications.",
  },
  "/login": {
    title: "Sign In",
    description: "Sign in to access the Permit Request Service Portal.",
    noIndex: true,
  },
  "/signup": {
    title: "Sign Up",
    description: "Create an account to submit and track permit applications.",
    noIndex: true,
  },
  "/user": {
    title: "My Applications",
    description: "View and track your submitted permit applications.",
    noIndex: true,
  },
  "/review": {
    title: "Review Applications",
    description:
      "Administrator panel to review and process permit applications.",
    noIndex: true,
  },
};

useHead(() => {
  const meta = metaMap[route.path] || metaMap["/"];

  return {
    title: meta.title,
    meta: [
      {
        name: "description",
        content: meta.description,
      },
      ...(meta.noIndex
        ? [{ name: "robots", content: "noindex, nofollow" }]
        : []),
    ],
  };
});
</script>

<template>
  <div data-theme="forest">
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>
