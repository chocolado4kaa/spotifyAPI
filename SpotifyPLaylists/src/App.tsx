import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CallbackPage } from "./components/pages/CallbackPage/Callback";
import { Login } from "./components/pages/login/Login";
import { UserProfile } from "./components/pages/profile/Profile";
import { PrivateRoute, PublicOnlyRoute } from "./services/utils/router/guards";
import { MainPage } from "./components/pages/root/Root";
import "./App.css";

const queryClient = new QueryClient();

export const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter basename="/PlaylistGenerator/">
        <Routes>
          
          <Route element={<PrivateRoute />}>
            <Route path="/" element={<MainPage />} />
            <Route path="/playlist/:playlistId" element={<MainPage />} />
            <Route path="/profile" element={<UserProfile />} />
          </Route>

          <Route element={<PublicOnlyRoute />}>
            <Route path="/login" element={<Login />} />
          </Route>
          <Route path="/callback" element={<CallbackPage />} />

        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
};
