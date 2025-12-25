  export const useAuth = () => {
  const user = useState("user", () => null);
  const isLoggingIn = ref(false);
  const router = useRouter();
  const hasApps = useState("hasApps", () => false);

  const runtimeConfig = useRuntimeConfig();
  const API_URL = runtimeConfig.public.apiBase;

  const fetchUser = async () => {
    try {
      const data = await $fetch(`${API_URL}/auth/user`, {
        credentials: "include",
      });

      user.value = data;

      // Fetch user's applications on refresh
      if (user.value) {
        const applications = await $fetch("/api/applications");
        const userApps = applications.filter(
          (app) => app.applicant_email === user.value.email
        );
        hasApps.value = userApps.length > 0;
      }

      return data;
    } catch (err) {
      user.value = null;
      return null;
    }
  };

  // Login function
  const login = async (email, password) => {
    if (isLoggingIn.value) return false;

    isLoggingIn.value = true;

    try {
      // Login request
      await $fetch(`${API_URL}/auth/login`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: { email, password },
      });

      // Fetch logged-in user
      const currentUser = await fetchUser();

      if (!currentUser) throw new Error("User fetch failed");

      // Fetch applications
      const applications = await $fetch("/api/applications");

      // Redirect based on user type
      if (currentUser.is_admin) {
        router.push(applications.length ? "/review" : "/");
      } else {
        const userApps = applications.filter(
          (app) => app.applicant_email === currentUser.email
        );

        hasApps.value = userApps.length > 0;

        router.push(userApps.length ? "/user" : "/apply");
      }

      return true;
    } catch (error) {
      // Extract server error message
      const backendData = error?.data;
      const message = backendData?.message
        ? Array.isArray(backendData.message)
          ? backendData.message.join(", ")
          : backendData.message
        : error?.message || "Login failed";

      alert(message); 
      console.error("Login error:", message);

      return false;
    } finally {
      isLoggingIn.value = false;
    }
  };

  const logout = async () => {
    try {
      await $fetch(`${API_URL}/auth/logout`, {
        method: "POST",
        credentials: "include",
      });
    } finally {
      // ALWAYS clear frontend state
      user.value = null;
      hasApps.value = false;
    }
  };

  const isLoggedIn = computed(() => !!user.value);

  return { user, isLoggedIn, isLoggingIn, hasApps, login, fetchUser, logout };
};
