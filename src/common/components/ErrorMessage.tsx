import { Alert } from "@mui/material";

interface ErrorMessageProps {
  errorMessage: string | undefined;
}

const ErrorMessage = ({ errorMessage }: ErrorMessageProps) => {
  if (!errorMessage) return null;
  return <Alert severity="error">{errorMessage}</Alert>;
};

export default ErrorMessage;
