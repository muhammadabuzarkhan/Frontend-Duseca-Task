// src/App.jsx
import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import PostPage from "./Pages/Posts"; // Add Post page
import AllPost from "./Pages/Blogs"; // All Posts page
import AnalyticsPage from "./Pages/Analytics";
import DashboardPage from "./Pages/Dashboard";
import PostDetails from "./Components/Post/Details/PostDetail";
import Sidebar from "./Components/Sidebar/Sidebar";
import PageLoader from "./Components/loader/PageLoader";

function AppContent() {
  const location = useLocation();
  const [loading, setLoading] = useState(false);

  // 👇 Trigger loader on route change
  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 700); // simulate route loading
    return () => clearTimeout(timer);
  }, [location]);

  // 👇 Hide sidebar on specific route(s)
  const hideSidebar = /^\/posts\/[^/]+$/.test(location.pathname); 
  // Matches routes like /posts/123 or /posts/some-slug

  return (
    <>
      {loading && <PageLoader />} {/* ✅ Loader overlay */}

      {/* ✅ Sidebar only if not on Post Details page */}
      {!hideSidebar && <Sidebar />}

      <Routes>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/post" element={<PostPage />} />
        <Route path="/allpost" element={<AllPost />} />
        <Route path="/analytics" element={<AnalyticsPage />} />
        <Route path="/posts/:id" element={<PostDetails />} />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
