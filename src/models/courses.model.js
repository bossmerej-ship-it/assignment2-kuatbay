import { randomUUID } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const DATA_FILE = path.join(import.meta.dirname, '..', '..', 'data', 'courses.json');
const LEVELS = ['beginner', 'intermediate', 'advanced'];

async function readCourses() {
  const text = await readFile(DATA_FILE, 'utf8');
  return JSON.parse(text);
}

async function writeCourses(courses) {
  await writeFile(DATA_FILE, JSON.stringify(courses, null, 2) + '\n');
}

// Takes only the course fields, so the client cannot set id or dates.
function pickFields(body) {
  const fields = {};
  if (body.title !== undefined) fields.title = body.title;
  if (body.instructor !== undefined) fields.instructor = body.instructor;
  if (body.level !== undefined) fields.level = body.level;
  if (body.credits !== undefined) fields.credits = body.credits;
  return fields;
}

// Returns a list of all problems. With partial = true missing fields are allowed.
export function validateCourse(body, partial) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return ['body must be a JSON object'];
  }

  const title = body.title;
  const instructor = body.instructor;
  const level = body.level;
  const credits = body.credits;
  const errors = [];

  if (title === undefined) {
    if (!partial) errors.push('title is required');
  } else if (typeof title !== 'string' || title.trim() === '') {
    errors.push('title must be a non-empty string');
  }

  if (instructor === undefined) {
    if (!partial) errors.push('instructor is required');
  } else if (typeof instructor !== 'string' || instructor.trim() === '') {
    errors.push('instructor must be a non-empty string');
  }

  if (level === undefined) {
    if (!partial) errors.push('level is required');
  } else if (!LEVELS.includes(level)) {
    errors.push('level must be one of: beginner, intermediate, advanced');
  }

  if (credits !== undefined) {
    if (!Number.isInteger(credits) || credits < 1 || credits > 10) {
      errors.push('credits must be an integer from 1 to 10');
    }
  }

  return errors;
}

export async function findAll(level) {
  const courses = await readCourses();
  if (level === undefined) return courses;
  return courses.filter((course) => course.level.toLowerCase() === String(level).toLowerCase());
}

export async function findById(id) {
  const courses = await readCourses();
  return courses.find((course) => course.id === id);
}

export async function create(body) {
  const courses = await readCourses();
  const now = new Date().toISOString();
  const course = pickFields(body);
  course.id = randomUUID();
  course.createdAt = now;
  course.updatedAt = now;
  courses.push(course);
  await writeCourses(courses);
  return course;
}

// PUT: old fields are removed, only id and createdAt stay.
export async function replace(id, body) {
  const courses = await readCourses();
  const index = courses.findIndex((course) => course.id === id);
  if (index === -1) return null;

  const course = pickFields(body);
  course.id = id;
  course.createdAt = courses[index].createdAt;
  course.updatedAt = new Date().toISOString();
  courses[index] = course;
  await writeCourses(courses);
  return courses[index];
}

// PATCH: old fields stay, the sent ones are changed.
export async function update(id, body) {
  const courses = await readCourses();
  const index = courses.findIndex((course) => course.id === id);
  if (index === -1) return null;

  const course = courses[index];
  const changes = pickFields(body);
  if (changes.title !== undefined) course.title = changes.title;
  if (changes.instructor !== undefined) course.instructor = changes.instructor;
  if (changes.level !== undefined) course.level = changes.level;
  if (changes.credits !== undefined) course.credits = changes.credits;
  course.updatedAt = new Date().toISOString();
  await writeCourses(courses);
  return courses[index];
}

export async function remove(id) {
  const courses = await readCourses();
  const index = courses.findIndex((course) => course.id === id);
  if (index === -1) return false;

  courses.splice(index, 1);
  await writeCourses(courses);
  return true;
}
