import { Component } from "react";

class Courses extends Component {
  constructor(props) {
    super(props);

    this.state = {
      courses: [],
      courseId: "",
      course_name: "",
      credits: ""
    };

    this.courseApi = "http://localhost:3000/api/courses";
  }

  componentDidMount() {
    this.fetchCourses();
  }

  fetchCourses = async () => {
    const res = await fetch(this.courseApi);
    const data = await res.json();
    this.setState({ courses: data });
  };

  editCourse = async (id) => {
  const res = await fetch(this.courseApi + "/" + id);
  const c = await res.json();

  this.setState({
  courseId: c._id,
  course_name: c.course_name,
  credits: c.credits
});

};


  deleteCourse = async (id) => {
    if (!window.confirm("Delete course #" + id + "?")) return;

    await fetch(this.courseApi + "/" + id, { method: "DELETE" });
    this.fetchCourses();
  };

  handleChange = (e) => {
    this.setState({ [e.target.id]: e.target.value });
  };

  handleSubmit = async (e) => {
    e.preventDefault();

    const { courseId, course_name, credits } = this.state;

    const payload = {
      course_name,
      credits: Number(credits)
    };

    console.log("Submitting course form, id:", courseId);
    console.log("Course payload:", payload);

    if (courseId) {
      await fetch(this.courseApi + "/" + courseId, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
    } else {
      await fetch(this.courseApi, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
    }

    this.resetForm();
    this.fetchCourses();
  };

 resetForm = () => {
  this.setState({
    courseId: null,
    course_name: "",
    credits: ""
  });
};


  render() {
    const { courses, course_name, credits } = this.state;

    return (
      <div>
        <header>
          <h1>Courses</h1>
          <div className="muted">Simple CRUD UI</div>
        </header>

        <br />

        <form onSubmit={this.handleSubmit}>
          <input
            id="course_name"
            placeholder="Course Name"
            value={course_name}
            onChange={this.handleChange}
            required
          />

          <input
            id="credits"
            type="number"
            placeholder="Credits"
            value={credits}
            onChange={this.handleChange}
            required
          />

          <button type="submit">
          {this.state.courseId ? "Update" : "Save"}
          </button>

          <button type="button" onClick={this.resetForm}>
            Reset
          </button>
        </form>

        <hr />
        <br />

        <table id="coursesTable" border="1">
          <thead>
            <tr>
              <th>ID</th>
              <th>Course Name</th>
              <th>Credits</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {courses.map((c) => (
              <tr key={c.course_id}>
                <td>{c.course_id}</td>
                <td>{c.course_name}</td>
                <td>{c.credits}</td>
                <td>
                  <button onClick={() => this.editCourse(c.course_id)}>
                    Edit
                  </button>
                  <button onClick={() => this.deleteCourse(c.course_id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <hr />
        <br />
      </div>
    );
  }
}

export default Courses;
