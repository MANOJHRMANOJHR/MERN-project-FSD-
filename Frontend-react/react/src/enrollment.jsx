import { Component } from "react";

class Enrollments extends Component {
  constructor(props) {
    super(props);

    this.state = {
      enrollments: [],
      enrollId: null,
      student_id: "",
      course_id: ""
    };

    this.enrollApi = "http://localhost:3000/api/enrollments";
  }

  componentDidMount() {
    this.fetchEnrollments();
  }

  // Fetch all enrollments
  fetchEnrollments = async () => {
    const res = await fetch(this.enrollApi);
    const data = await res.json();
    this.setState({ enrollments: data });
  };

  // Edit enrollment
  editEnrollment = async (id) => {
    const res = await fetch(`${this.enrollApi}/${id}`);
    const e = await res.json();

  this.setState({
  enrollId: e._id,
  student_id: e.student_id,
  course_id: e.course_id
});

  };

  // Delete enrollment
  deleteEnrollment = async (id) => {
    if (!window.confirm(`Delete enrollment #${id}?`)) return;

    await fetch(`${this.enrollApi}/${id}`, { method: "DELETE" });
    this.fetchEnrollments();
  };

  // Handle input change
  handleChange = (e) => {
    this.setState({ [e.target.id]: e.target.value });
  };

  // Submit form
  handleSubmit = async (e) => {
    e.preventDefault();

    const { enrollId, student_id, course_id } = this.state;

    const payload = {
      student_id: student_id,
      course_id: course_id
    };

    if (enrollId) {
      await fetch(`${this.enrollApi}/${enrollId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
    } else {
      await fetch(this.enrollApi, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
    }

    this.resetForm();
    this.fetchEnrollments();
  };

  // Reset form
  resetForm = () => {
    this.setState({
      enrollId: null,
      student_id: "",
      course_id: ""
    });
  };

  render() {
    const { enrollments, student_id, course_id } = this.state;

    return (
      <div>
        <header>
          <h1>Enrollments</h1>
          <div className="muted">Simple CRUD UI</div>
        </header>

        <br />

        <form onSubmit={this.handleSubmit}>
          <input
            id="student_id"
            type="text"
            placeholder="Student ID"
            value={student_id}
            onChange={this.handleChange}
            required
          />

          <input
            id="course_id"
            type="text"
            placeholder="Course ID"
            value={course_id}
            onChange={this.handleChange}
            required
          />

          <button type="submit">
          {this.state.enrollId ? "Update" : "Save"}
          </button>

          <button type="button" onClick={this.resetForm}>
            Reset
          </button>
        </form>

        <hr />
        <br />

        <table id="enrollmentsTable" border="1">
          <thead>
            <tr>
              <th>ID</th>
              <th>Student ID</th>
              <th>Course ID</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {enrollments.map((e) => (
              <tr key={e.enroll_id}>
                <td>{e.enroll_id}</td>
                <td>{e.student_id}</td>
                <td>{e.course_id}</td>
                <td>
                  <button onClick={() => this.editEnrollment(e.enroll_id)}>
                    Edit
                  </button>
                  <button onClick={() => this.deleteEnrollment(e.enroll_id)}>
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

export default Enrollments;
