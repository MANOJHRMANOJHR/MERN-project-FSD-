import React, { Component } from "react";
import Students from "./student.jsx";
import Courses from "./course.jsx";
import Enrollments from "./enrollment.jsx";

class App extends Component {
  render() {
    return (
      <div>
        <Students />
        <Courses />
        <Enrollments />
      </div>
    );
  }
}

export default App;
