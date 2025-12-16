import { BrowserRouter, Routes, Route, Navigate } from "react-router";
import "./App.css";
import { Login } from "./components/pages/login/Login";
import { CallbackPage } from "./components/pages/CallbackPage/Callback";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {UserProfile} from "./components/pages/profile/Profile";

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter basename="/PlaylistGenerator/">
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/callback" element={<CallbackPage />} />
          <Route path="/profile" element={<UserProfile />} />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
