//Screen
import Header from "./screens/header";
import Sidebar from "./screens/sidebar";
import HomePage from "./screens/home";
import Rightbar from "./screens/rightbar";
import CoursePage from "./screens/course";
import DiscoverPage from "./screens/discover";
import CategoriesPage from "./screens/categories";
import MyCoursesPage from "./screens/mycourses";

import "./css/App.css";
import "./css/uifont.css";
import "./css/props.css";
import React from "react";
import { Route, Routes, NavLink, HashRouter } from "react-router-dom";

function App() {
  return (
    <div className="App flex">
      <HashRouter>
        <Sidebar />
        <div className="app-content">
          <Routes>
            <Route exact path="/" Component={HomePage} />
            <Route path="/course/:courseid" Component={CoursePage} />
            <Route path="/discover" Component={DiscoverPage} />
            <Route path="/cates" Component={CategoriesPage} />
            <Route path="/my-courses" Component={MyCoursesPage} />
          </Routes>
        </div>
      </HashRouter>
      {/*<Rightbar />*/}
    </div>
  );
}

export default App;
