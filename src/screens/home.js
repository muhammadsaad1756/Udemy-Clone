import React, { useState, useEffect } from "react";
import course1 from "../ui/course-1.png";
import course2 from "../ui/course-2.jpg";
import { NavLink } from "react-router-dom";

function HomePage() {
  useEffect(() => {
    document.title = "Udemy";
  });

  const [popularCourse, setPopularCourse] = useState([
    {
      ID: 1,
      title:
        "Learning How to Create Beautiful Scenes in Illustrator in 60 minutes ",
      tutor: {
        ID: 1,
        name: "Lana Marandina",
        username: "lanamara",
        dp: "http://picsum.photos/100/10" + 1,
      },
      duration: "82 min",
      poster: course1,
    },

    {
      ID: 2,
      title:
        "Creating a beautiful Potrait illustration. Learning new Techniques and Tricks",
      tutor: {
        ID: 2,
        name: "Uran Design",
        username: "urandes",
        dp: "http://picsum.photos/100/10" + 2,
      },
      duration: "1hr 13min",
      poster: course2,
    },
  ]);

  const [topTutors, setTopTutors] = useState([
    {
      ID: 1,
      name: "Lana Marandina",
      username: "lanamara",
      dp: "http://picsum.photos/100/10" + 1,
    },

    {
      ID: 2,
      name: "Uran Design",
      username: "urandes",
      dp: "http://picsum.photos/100/10" + 2,
    },
    {
      ID: 3,
      name: "Uran Design",
      username: "urandes",
      dp: "http://picsum.photos/100/10" + 3,
    },
    {
      ID: 4,
      name: "Lana Marandina",
      username: "lanamara",
      dp: "http://picsum.photos/100/10" + 4,
    },

    {
      ID: 5,
      name: "Uran Design",
      username: "urandes",
      dp: "http://picsum.photos/100/10" + 5,
    },
    {
      ID: 6,
      name: "Uran Design",
      username: "urandes",
      dp: "http://picsum.photos/100/10" + 6,
    },
  ]);

  //Live Tutors List

  var tutorList = [];
  for (let i = 0; i < 8; i++) {
    tutorList.push(
      <button className="tutor rel" key={"tutor-live-" + i}>
        <img src={"http://picsum.photos/100/100" + i} className="bl" />
      </button>
    );
  }

  var courseList = [];
  for (let i = 0; i < popularCourse.length; i++) {
    courseList.push(
      <NavLink
        to={"/course/" + popularCourse[i].ID}
        className="course rel"
        key={"popular-course-" + i}
      >
        <div
          className="block rel"
          style={{
            background:
              "#e2e2e2 url(" + popularCourse[i].poster + ") no-repeat center",
          }}
        >
          <div className="user abs aic flex">
            <div className="pic">
              <img src={popularCourse[i].tutor.dp} className="bl"></img>
            </div>
            <div className="meta rel">
              <h2 className="s15 fontb cfff name">
                {popularCourse[i].tutor.name}
              </h2>
              <h2 className="s13 fontn cfff uname">
                @{popularCourse[i].tutor.username}
              </h2>
            </div>
          </div>

          <div className="dura abs">
            <h2 className="s13 fontb cfff name">{popularCourse[i].duration}</h2>
          </div>

          <div className="course-title abs">
            <h2 className="s13 fontb cfff name">{popularCourse[i].title}</h2>
          </div>
        </div>
      </NavLink>
    );
  }

  var topTutorsList = [];
  for (let i = 0; i < topTutors.length; i++) {
    topTutorsList.push(
      <a href="#" className="user-block rel noul" key={"top-tutors-" + i}>
        <div className="user aic flex">
          <div className="pic">
            <img src={topTutors[i].dp} className="bl"></img>
          </div>
          <div className="meta rel">
            <h2 className="s15 fontb c333 name">{topTutors[i].name}</h2>
            <h2 className="s13 fontn c333 uname">@{topTutors[i].username}</h2>
          </div>
        </div>
      </a>
    );
  }

  return (
    <div className="home-page rel">
      {/* Tutors Live Now */}
      <div className="section rel">
        <h2 className="title s24 fontb">
          Streaming <span className="fontn">Now</span>{" "}
        </h2>

        <div className="tutors rel flex">{tutorList}</div>
      </div>

      {/* Popular Courses*/}
      <div className="section section-b rel">
        <h2 className="title s24 fontb">
          Popular <span className="fontn">This Week</span>{" "}
        </h2>

        <div className="courses rel flex">{courseList}</div>
      </div>

      {/* Top Tutors  */}
      <div className="section section-b rel">
        <h2 className="title s24 fontb">
          Top <span className="fontn">Tutors</span>{" "}
        </h2>

        <div className="top-tutors rel flex">{topTutorsList}</div>
      </div>
    </div>
  );
}

export default HomePage;
