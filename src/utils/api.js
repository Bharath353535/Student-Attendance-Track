import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Constants from "expo-constants";
import { Platform } from "react-native";

const expoApiUrl =
  Constants?.expoConfig?.extra?.apiUrl ||
  Constants?.manifest?.extra?.apiUrl ||
  process.env.API_URL;

const debuggerHost = Constants?.manifest?.debuggerHost || "";
const manifestHost = debuggerHost.split(":")[0] ||
  Constants?.expoConfig?.extra?.host;

const computedHost = manifestHost
  ? manifestHost === "127.0.0.1" || manifestHost === "localhost"
    ? Platform.OS === "android"
      ? "10.0.2.2"
      : "localhost"
    : manifestHost
  : null;

const resolvedHost = (() => {
  if (expoApiUrl) {
    return expoApiUrl;
  }

  if (computedHost) {
    return `http://${computedHost}:5000`;
  }

  if (Platform.OS === "android") {
    return "http://10.0.2.2:5000";
  }

  return "http://172.20.10.2:5000";
})();

if (!expoApiUrl && !computedHost) {
  console.warn(
    "API URL was not derived from Expo config or debugger host. " +
      "Using fallback host 172.20.10.2. If your device is on a different network, set API_URL in app.config.js or a .env file."
  );
}

const API_URL = resolvedHost;
const AUTH_BYPASS_PREFIXES = ["/api/auth/"];

console.log("Resolved API_URL:", API_URL);

let unauthorizedHandler = null;
let isHandlingUnauthorized = false;

export const setUnauthorizedHandler = (handler) => {
  unauthorizedHandler = typeof handler === "function" ? handler : null;
};

const api = axios.create({
  baseURL: API_URL,
  timeout: 10000
});

api.interceptors.request.use(
  async (config) => {
    try {
      const fullUrl = `${config.baseURL || ""}${config.url || ""}`;
      console.log("API REQUEST:", config.method, fullUrl);
      const requestUrl = `${config.url || ""}`;
      const isAuthBypass = AUTH_BYPASS_PREFIXES.some((prefix) =>
        requestUrl.startsWith(prefix)
      );
      const token = await AsyncStorage.getItem("token");

      if (token) {
        config.headers = {
          ...(config.headers || {}),
          Authorization: `Bearer ${token}`
        };
      } else if (!isAuthBypass) {
        const noTokenError = new axios.Cancel("No auth token available");
        noTokenError.isAuthMissing = true;
        throw noTokenError;
      }

      return config;
    } catch (err) {
      if (!axios.isCancel(err)) {
        console.log("TOKEN ERROR:", err);
      }
      return Promise.reject(err);
    }
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (axios.isCancel(error)) {
      return Promise.reject(error);
    }

    if (error.config) {
      const fullUrl = `${error.config.baseURL || ""}${error.config.url || ""}`;
      console.log("API RESPONSE ERROR FOR:", error.config.method, fullUrl);
    }

    if (error.response) {
      if (error.response.status === 401 && !isHandlingUnauthorized) {
        isHandlingUnauthorized = true;
        console.log("Unauthorized - logging out");

        try {
          await AsyncStorage.multiRemove(["token", "role"]);

          if (unauthorizedHandler) {
            await unauthorizedHandler();
          }
        } catch (handlerErr) {
          console.log("UNAUTHORIZED HANDLER ERROR:", handlerErr);
        } finally {
          isHandlingUnauthorized = false;
        }
      }

      console.log("API ERROR:", error.response.data);
    } else {
      console.log("NETWORK ERROR:", error.message);
    }

    return Promise.reject(error);
  }
);

export default api;
