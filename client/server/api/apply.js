export default defineEventHandler(async (event) => {
  try {
    const body = await readBody(event);

    const runtimeConfig = useRuntimeConfig();
    const API_URL = runtimeConfig.public.apiBase;

    return await $fetch(`${API_URL}/applications`, {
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
      : "Application submission failed";

    setResponseStatus(event, backendData?.statusCode || err?.status || 500);

    return { error: true, message };
  }
});
