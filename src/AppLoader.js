import React, { useState, useEffect } from "react";
import AppContext from "./AppContext";
import logo from "./ui/logo-coral.svg";
import "./css/App.css";
import "./css/props.css";
import "./css/uifont.css";

import { Route, NavLink, HashRouter, Routes } from "react-router-dom";

//screens
import Sidebar from "./screens/sidebar";
import HomePage from "./screens/home";
import CoursePage from "./screens/course";
import Rightbar from "./screens/rightbar";
import DiscoverPage from "./screens/discover";
import CategoriesPage from "./screens/categories";
import MyCoursesPage from "./screens/mycourses";
import AccountPage from "./screens/oauth";
// import * as fire_base from "firebase";
import fire_base from "firebase/compat/app";
import "firebase/compat/auth";
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.2.0/firebase-app.js";

global.firebase = fire_base;
// const firebaseApp = firebase.initializeApp(firebaseConfig);

// Import the functions you need from the SDKs you need
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

global.fire = {
  ID: null,
};
// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBncO2HI2bzcfGX_YY0nx_5cw4Ln02hYpQ",
  authDomain: "udemy-clone-6ee50.firebaseapp.com",
  projectId: "udemy-clone-6ee50",
  storageBucket: "udemy-clone-6ee50.appspot.com",
  messagingSenderId: "639197401137",
  appId: "1:639197401137:web:65731560fa9195fd2dc510",
};

// Initialize Firebase
global.firebase.initializeApp(firebaseConfig);

export default function AppLoader() {
  const [isFireUser, setisFireUser] = useState(false);
  const initFirebase = async (context) => {
    global.firebase.auth().onAuthStateChanged((user) => {
      if (user) {
        console.log("You are signed in...");
        setisFireUser(true);
      } else {
        console.log("You are guest...");
        setisFireUser(false);
        // context.setAppLoaded(true);
        setTimeout(() => {
          context.setAppLoaded(true);
        }, 500);
      }
    });
  };
  const splash = (context) => {
    return (
      <div className="App flex">
        <div className="splash abs abc">
          <img src={logo} className="bl" />
        </div>
      </div>
    );
  };

  const loadApp = async (context) => {
    await initFirebase(context);
  };
  return (
    <AppContext.Consumer>
      {(context) => {
        return context.appLoaded() ? (
          <div className="App flex">
            <HashRouter>
              <Sidebar />
              <div className="app-content">
                {/* <CoursePage /> */}
                {/* <HomePage /> */}
                <Routes>
                  <Route exact path="/" Component={HomePage} />
                  <Route path="/course/:courseid" Component={CoursePage} />
                  <Route path="/discover" Component={DiscoverPage} />
                  <Route path="/categories" Component={CategoriesPage} />
                  <Route path="/my-courses" Component={MyCoursesPage} />
                  *<Route path="/oauth" Component={AccountPage} />
                </Routes>
              </div>
              {/* <Rightbar /> */}
            </HashRouter>
          </div>
        ) : (
          <AppContext.Consumer>
            {(context) => {
              loadApp(context);
              return splash(context);
            }}
          </AppContext.Consumer>
        );
      }}
    </AppContext.Consumer>
  );
}
