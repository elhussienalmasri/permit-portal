export default defineEventHandler(async (event) => {
  try {
    const body = await readBody(event);

    const runtimeConfig = useRuntimeConfig();
    const API_URL = runtimeConfig.public.apiBase;

    return await $fetch(`${API_URL}/auth/signup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
    });
  } catch (err) {
    const backendData = err?.data;

    const message = backendData?.message
      ? Array.isArray(backendData.message)
        ? backendData.message.join(", ")
        : backendData.message
      : "Signup failed";

    setResponseStatus(event, backendData?.statusCode || err?.status || 500);
    return { error: true, message };
  }
});
