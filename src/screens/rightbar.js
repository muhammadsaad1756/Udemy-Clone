import React, { useState } from "react";
import course1 from "../ui/course-1.png";
import course2 from "../ui/course-2.jpg";
import Cake from "../ui/cake.png";

function Rightbar() {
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
    {
      ID: 3,
      title:
        "Creating a beautiful Potrait illustration. Learning new Techniques and Tricks",
      tutor: {
        ID: 3,
        name: "Uran Design",
        username: "urandes",
        dp: "http://picsum.photos/100/10" + 3,
      },
      duration: "1hr 13min",
      poster: course2,
    },
  ]);

  var courseList = [];
  for (let i = 0; i < popularCourse.length; i++) {
    courseList.push(
      <a href="#" className="course rel new" key={"popular-course-" + i}>
        <div
          className="block rel"
          style={{
            background:
              "#e2e2e2 url(" + popularCourse[i].poster + ") no-repeat center",
          }}
        >
          <div className="user abs aic flex">
            <div className="pic flex">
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
            <h2 className="s13 fontb cfff uname">{popularCourse[i].title}</h2>
          </div>
        </div>
      </a>
    );
  }

  return (
    <div className="rightbar rel">
      <div className="section rel">
        <h2 className="title s24 fontb">
          Advanced <span className="fontn">Search</span>{" "}
        </h2>

        <div className="search-box rel flex">
          <input
            type="text"
            placeholder="Start writing something ..."
            className="qry s15 fontb"
          />
          <button className="go cfff s15 fontb">Find</button>
        </div>
      </div>

      <div className="section section-b rel">
        <div className="courses rel flex">
          <div className="course-a mar">{courseList[0]}</div>
          <div className="flex cols new">
            {courseList[1]}
            {courseList[2]}
          </div>
        </div>
      </div>

      <div className="section section-b rel">
        <h2 className="title s24 fontb">
          Special <span className="fontn">Offers</span>{" "}
        </h2>
        <div className="special-offer rel flex">
          <div className="meta rel">
            <h2 className="h1 s20 fontb">50 Days Premium!</h2>
            <h2 className="h2 s14 fontb">Get it before 9.9.2023</h2>
            <button className="s15 fontb">Learn More</button>
          </div>

          <div className="vector rel">
            <img src={Cake} />
          </div>
          <div className="ring abs" />
        </div>
      </div>
    </div>
  );
}

export default Rightbar;
