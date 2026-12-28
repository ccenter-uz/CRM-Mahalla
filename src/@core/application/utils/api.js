import axios from "axios";
import Cookies from "js-cookie";
import { toast } from "react-toastify";

export const api = axios.create({
  baseURL: "https://api.crmmu.ccenter.uz/api/v1",
  timeout: 60000,
});

export const IMG_URL= "https://storage.googleapis.com/telecom2003"

// Interceptor for all api request
api.interceptors.request.use(
  function (config) {
    // ids from the address bar are put into paths: block "../", "?" and "#" (params go in `params`)
    if (/\.\.|%2e|%2f|[?#\\]/i.test(config.url)) {
      return Promise.reject(new Error("Invalid request path"));
    }
    const token = Cookies.get("access_token");
    config.headers = {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      Accept: "application/json",
      ...config.headers,
    };

    return config;
  },
  function (error) {
    toast.error(error.message, {
      position: "bottom-right",
      hideProgressBar: false,
    });

    return Promise.reject(error);
  }
);

// Interceptor for all api response
// Always reject: a resolved error looks like data to the caller and crashes the page.
api.interceptors.response.use(
  function (response) {
    return response;
  },
  function (error) {
    if (!error.response) {
      error["response"] = {
        data: {
          errors: [
            {
              message:
                "Проверьте подключение к Интернету или Сервер не отвечает",
            },
          ],
        },
      };
    }

    const { status, data } = error.response;
    const notify = status === 400 || status === 403 || status === 422 ? toast.warn : toast.error;
    notify(data?.message || data?.errors?.[0]?.message || error.message, {
      position: "bottom-right",
      hideProgressBar: false,
    });

    // not on the sign-in page: a wrong password must not reload it
    if ((status === 401 || status === 403) && !window.location.pathname.endsWith("/signin")) {
      Cookies.remove("access_token");
      Cookies.remove("role");
      window.location.assign("/signin");
    }

    return Promise.reject(error);
  }
);
