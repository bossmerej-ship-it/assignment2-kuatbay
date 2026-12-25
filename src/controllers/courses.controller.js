import * as Course from '../models/courses.model.js';

function sendNotFound(req, res) {
  res.status(404).json({
    error: { status: 404, message: `Course with id ${req.params.id} not found` },
  });
}

export async function listCourses(req, res) {
  const courses = await Course.findAll(req.query.level);
  res.json({ count: courses.length, data: courses });
}

export async function getCourse(req, res) {
  const course = await Course.findById(req.params.id);
  if (!course) return sendNotFound(req, res);
  res.json({ data: course });
}

export async function createCourse(req, res) {
  const course = await Course.create(req.body);
  res.set('Location', `/api/courses/${course.id}`);
  res.status(201).json({ data: course });
}

export async function replaceCourse(req, res) {
  const course = await Course.replace(req.params.id, req.body);
  if (!course) return sendNotFound(req, res);
  res.json({ data: course });
}

export async function updateCourse(req, res) {
  const course = await Course.update(req.params.id, req.body);
  if (!course) return sendNotFound(req, res);
  res.json({ data: course });
}

export async function deleteCourse(req, res) {
  const deleted = await Course.remove(req.params.id);
  if (!deleted) return sendNotFound(req, res);
  res.status(204).end();
}
