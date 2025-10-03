// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import PostPage from './Pages/Posts'
// import AllPost from './Pages/Blogs'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//     <PostPage/>
//     <AllPost/>
     
//     </>
//   )
// }

// export default App


// src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import PostPage from "./Pages/Posts";   // Add Post page
import AllPost from "./Pages/Blogs";    // All Posts page
import AnalyticsPage from "./Pages/Analytics";
import DashboardPage from "./Pages/Dashboard";
import PostDetails from "./Components/Post/Details/PostDetail";

function App() {
  return (
    <Router>
      <Routes>
        {/* Default route */}

        <Route path="/" element={<DashboardPage />} />
    {/* All posts route */}
        <Route path="/post" element={<PostPage />} />
        <Route path="/allpost" element={<AllPost />} />
        <Route path="/analytics" element={<AnalyticsPage />} />
        <Route path="/posts/:id" element={<PostDetails />} />

      </Routes>
    </Router>
  );
}

export default App;
