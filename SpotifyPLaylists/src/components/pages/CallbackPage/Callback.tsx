import { Navigate } from "react-router-dom";
import { useAuthQuery } from "../../../services/hooks/useAuthQuery";

export const CallbackPage = () => {
  const code = new URLSearchParams(window.location.search).get("code");
  const { isPending, isError, isSuccess, error } = useAuthQuery(code!);

  if (!code || isError) return <Navigate to="/" replace />;
  if (isSuccess) return <Navigate to="/profile" replace />;

  const statusMessage = {
    pending: "Exchanging code for token...",
    error: `Error during authentication.`,
    success: "Authentication successful! Redirecting...",
  };

  const result = isPending
    ? statusMessage.pending
    : isError
    ? statusMessage.error
    : isSuccess
    ? statusMessage.success
    : "No code provided.";

  if (isError) console.error("Authentication error:", error);

  return <div>{result}</div>;
};
