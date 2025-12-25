export default defineEventHandler(async (event) => {
  try {
    const runtimeConfig = useRuntimeConfig();
    const API_URL = runtimeConfig.public.apiBase;

    const applications = await $fetch(`${API_URL}/applications`, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    });
    return applications;
  } catch (err) {
    const backendData = err?.data;

    const message = backendData?.message
      ? Array.isArray(backendData.message)
        ? backendData.message.join(", ")
        : backendData.message
      : "Failed to fetch applications";

    setResponseStatus(event, backendData?.statusCode || err?.status || 500);

    return { error: true, message };
  }
});
