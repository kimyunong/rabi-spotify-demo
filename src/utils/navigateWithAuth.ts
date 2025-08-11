import { NavigateFunction } from "react-router-dom";
import { useSnackbar } from "../common/components/SnackBarContext";

export const useNavigateWithAuth = () => {
  const showSnackbar = useSnackbar();

  return (navigate: NavigateFunction, targetUrl: string) => {
    const token = localStorage.getItem("access_token");

    if (!token) {
      showSnackbar("로그인이 필요한 기능입니다.");
      return;
    }

    navigate(targetUrl);
  };
};
