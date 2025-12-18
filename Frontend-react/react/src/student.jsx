import { Component } from 'react';

class Students extends Component {
  state = {
    students: [],
    studentId: '',
    name: '',
    age: '',
    email: '',
    department: '',
    year: ''
  };

  apiRoot = 'http://localhost:3000/api/students';

  componentDidMount() {
    this.fetchStudents();
  }

  fetchStudents = async () => {
    const res = await fetch(this.apiRoot);
    const data = await res.json();
    this.setState({ students: data });
  };

  handleChange = (e) => {
    this.setState({ [e.target.id]: e.target.value });
  };

  handleSubmit = async (e) => {
    e.preventDefault();
    const { studentId, name, age, email, department, year } = this.state;
    const payload = { name, age: Number(age), email, department, year };

    if (studentId) {
      await fetch(`${this.apiRoot}/${studentId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
    } else {
      await fetch(this.apiRoot, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
    }

    this.setState({ studentId: '', name: '', age: '', email: '', department: '', year: '' });
    this.fetchStudents();
  };

handleEdit = async (id) => {
  const res = await fetch(`${this.apiRoot}/${id}`);
  const s = await res.json();

  this.setState({
    studentId: s._id,   // 🔥 FIX
    name: s.name,
    age: s.age,
    email: s.email,
    department: s.department,
    year: s.year
  });
};

  handleDelete = async (id) => {
    if (!window.confirm(`Delete student #${id}?`)) return;
    await fetch(`${this.apiRoot}/${id}`, { method: 'DELETE' });
    this.fetchStudents();
  };

handleReset = () => {
  this.setState({
    studentId: null,
    name: '',
    age: '',
    email: '',
    department: '',
    year: ''
  });
};

  render() {
    const { students, name, age, email, department, year } = this.state;

    return (
      <div>
        <header>
          <h1>Students</h1>
          <div className="muted">Simple CRUD UI</div>
        </header>

        <form onSubmit={this.handleSubmit}>
          <input id="name" placeholder="Name" value={name} onChange={this.handleChange} required />
          <input id="age" type="number" placeholder="Age" value={age} onChange={this.handleChange} required />
          <input id="email" type="email" placeholder="Email" value={email} onChange={this.handleChange} required />
          <input id="department" placeholder="Department" value={department} onChange={this.handleChange} required />
          <input id="year" placeholder="Year" value={year} onChange={this.handleChange} required />
          <button type="submit">
            {this.state.studentId ? 'Update' : 'Save'}
          </button>
          <button type="button" onClick={this.handleReset}>Reset</button>
        </form>

        <table id="studentsTable">
          <thead>
            <tr>
              <th>ID</th><th>Name</th><th>Age</th><th>Email</th><th>Department</th><th>Year</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map(s => (
              <tr key={s.id}>
                <td>{s.id}</td>
                <td>{s.name}</td>
                <td>{s.age}</td>
                <td>{s.email}</td>
                <td>{s.department}</td>
                <td>{s.year}</td>
                <td>
                  <button onClick={() => this.handleEdit(s.id)}>Edit</button>
                  <button onClick={() => this.handleDelete(s.id)}>Delete</button>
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

export default Students;
