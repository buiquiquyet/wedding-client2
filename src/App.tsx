import { Navigate, Route, Routes } from "react-router-dom";

import InvitationPage from "./pages/InvitationPage";
import AdminDashboard from "./pages/admin/AdminDashboard";

export default function App() {
  return (
    <Routes>
      {/* Trang chủ */}
      <Route
        path="/"
        element={<Navigate to="/vantuyenthudieuwedding" replace />}
      />

      {/* Thiệp cưới */}
      <Route path="/vantuyenthudieuwedding" element={<InvitationPage />} />

      <Route
        path="/vantuyenthudieuwedding/:guestSlug"
        element={<InvitationPage />}
      />

      {/* Admin chung */}
      <Route path="/admin" element={<AdminDashboard />} />

      {/* Đường dẫn cũ tự chuyển về Admin mới */}
      <Route path="/admin/guests" element={<Navigate to="/admin" replace />} />

      <Route path="/admin/wishes" element={<Navigate to="/admin" replace />} />

      {/* Không tìm thấy trang */}
      <Route
        path="*"
        element={<Navigate to="/vantuyenthudieuwedding" replace />}
      />
    </Routes>
  );
}
