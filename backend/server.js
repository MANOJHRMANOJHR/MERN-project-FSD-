const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const connectMongoDB = require('./db');
const { ObjectId } = require('mongodb');

const app = express();
app.use(cors());
app.use(bodyParser.json());

/* -------------------- STUDENTS CRUD -------------------- */

// GET all students
app.get('/api/students', async (req, res) => {
  try {
    const db = await connectMongoDB();
    const students = await db.collection('students').find().toArray();

    const formatted = students.map(s => ({
      id: s._id,
      name: s.name,
      age: s.age,
      email: s.email,
      department: s.department,
      year: s.year
    }));

    res.json(formatted);
  } catch (err) {
    console.error(err);
    res.status(500).json([]);
  }
});


// GET student by id
app.get('/api/students/:id', async (req, res) => {
  try {
    const db = await connectMongoDB();
    const student = await db
      .collection('students')
      .findOne({ _id: new ObjectId(req.params.id) });

    res.json(student || null);
  } catch (err) {
    res.status(500).json({ error: 'DB error' });
  }
});

// CREATE student
app.post('/api/students', async (req, res) => {
  const { name, age, email, department, year } = req.body;

  try {
    const db = await connectMongoDB();
    const result = await db.collection('students').insertOne({
      name,
      age,
      email,
      department,
      year
    });

    res.status(201).json({ id: result.insertedId });
  } catch (err) {
    res.status(500).json({ error: 'DB error' });
  }
});

// UPDATE student
app.put('/api/students/:id', async (req, res) => {
  const { name, age, email, department, year } = req.body;

  try {
    const db = await connectMongoDB();
    await db.collection('students').updateOne(
      { _id: new ObjectId(req.params.id) },
      { $set: { name, age, email, department, year } }
    );

    res.json({ updated: true });
  } catch (err) {
    res.status(500).json({ error: 'DB error' });
  }
});

// DELETE student
app.delete('/api/students/:id', async (req, res) => {
  try {
    const db = await connectMongoDB();
    await db
      .collection('students')
      .deleteOne({ _id: new ObjectId(req.params.id) });

    res.json({ deleted: true });
  } catch (err) {
    res.status(500).json({ error: 'DB error' });
  }
});

/* -------------------- COURSES CRUD -------------------- */

// GET all courses
app.get('/api/courses', async (req, res) => {
  try {
    const db = await connectMongoDB();
    const courses = await db.collection('courses').find().toArray();

    const formatted = courses.map(c => ({
      course_id: c._id,
      course_name: c.course_name,
      credits: c.credits
    }));

    res.json(formatted);
  } catch (err) {
    console.error(err);
    res.status(500).json([]);
  }
});

// GET course by id
app.get('/api/courses/:id', async (req, res) => {
  try {
    const db = await connectMongoDB();
    const course = await db
      .collection('courses')
      .findOne({ _id: new ObjectId(req.params.id) });

    res.json(course || null);
  } catch (err) {
    res.status(500).json({ error: 'DB error' });
  }
});

// CREATE course
app.post('/api/courses', async (req, res) => {
  const { course_name, credits } = req.body;

  try {
    const db = await connectMongoDB();
    const result = await db.collection('courses').insertOne({
      course_name,
      credits
    });

    res.status(201).json({ id: result.insertedId });
  } catch (err) {
    res.status(500).json({ error: 'DB error' });
  }
});

// UPDATE course
app.put('/api/courses/:id', async (req, res) => {
  const { course_name, credits } = req.body;

  try {
    const db = await connectMongoDB();
    await db.collection('courses').updateOne(
      { _id: new ObjectId(req.params.id) },
      { $set: { course_name, credits } }
    );

    res.json({ updated: true });
  } catch (err) {
    res.status(500).json({ error: 'DB error' });
  }
});

// DELETE course
app.delete('/api/courses/:id', async (req, res) => {
  try {
    const db = await connectMongoDB();
    await db
      .collection('courses')
      .deleteOne({ _id: new ObjectId(req.params.id) });

    res.json({ deleted: true });
  } catch (err) {
    res.status(500).json({ error: 'DB error' });
  }
});

/* -------------------- ENROLLMENTS CRUD -------------------- */

// GET enrollment by id
app.get('/api/enrollments/:id', async (req, res) => {
  try {
    const db = await connectMongoDB();
    const enrollment = await db
      .collection('enrollments')
      .findOne({ _id: new ObjectId(req.params.id) });

    res.json(enrollment || null);
  } catch (err) {
    res.status(500).json({ error: 'DB error' });
  }
});


// GET all enrollments (with lookup)
app.get('/api/enrollments', async (req, res) => {
  try {
    const db = await connectMongoDB();
    const enrollments = await db.collection('enrollments').find().toArray();

    const formatted = enrollments.map(e => ({
      enroll_id: e._id,
      student_id: e.student_id.toString(),
      course_id: e.course_id.toString()
    }));

    res.json(formatted);
  } catch (err) {
    console.error(err);
    res.status(500).json([]);
  }
});


// CREATE enrollment
app.post('/api/enrollments', async (req, res) => {
  const { student_id, course_id } = req.body;

  try {
    const db = await connectMongoDB();
    const result = await db.collection('enrollments').insertOne({
      student_id: new ObjectId(student_id),
      course_id: new ObjectId(course_id)
    });

    res.status(201).json({ enroll_id: result.insertedId });
  } catch (err) {
    res.status(500).json({ error: 'DB error' });
  }
});

// DELETE enrollment
app.delete('/api/enrollments/:id', async (req, res) => {
  try {
    const db = await connectMongoDB();
    await db
      .collection('enrollments')
      .deleteOne({ _id: new ObjectId(req.params.id) });

    res.json({ deleted: true });
  } catch (err) {
    res.status(500).json({ error: 'DB error' });
  }
});

// UPDATE enrollment
app.put('/api/enrollments/:id', async (req, res) => {
  const { student_id, course_id } = req.body;

  try {
    const db = await connectMongoDB();
    await db.collection('enrollments').updateOne(
      { _id: new ObjectId(req.params.id) },
      {
        $set: {
          student_id: new ObjectId(student_id),
          course_id: new ObjectId(course_id)
        }
      }
    );

    res.json({ updated: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'DB error' });
  }
});


/* -------------------- SERVER -------------------- */

const PORT = process.env.PORT || 3000;
app.listen(PORT, () =>
  console.log(`Student API running on ${PORT}`)
);
