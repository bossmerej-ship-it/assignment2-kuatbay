import { randomUUID } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const DATA_FILE = path.join(import.meta.dirname, '..', '..', 'data', 'courses.json');
const FIELDS = ['title', 'instructor', 'level', 'credits'];
const LEVELS = ['beginner', 'intermediate', 'advanced'];

async function readCourses() {
  try {
    const text = await readFile(DATA_FILE, 'utf8');
    return JSON.parse(text);
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
    // The file does not exist yet, so create it with an empty list.
    await writeCourses([]);
    return [];
  }
}

async function writeCourses(courses) {
  await writeFile(DATA_FILE, JSON.stringify(courses, null, 2) + '\n');
}

// Takes only the course fields, so the client cannot set id or dates.
function pickFields(body) {
  const fields = {};
  for (const name of FIELDS) {
    if (body[name] !== undefined) fields[name] = body[name];
  }
  return fields;
}

// Returns a list of all problems. With partial = true missing fields are allowed.
export function validateCourse(body, partial) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return ['body must be a JSON object'];
  }

  const { title, instructor, level, credits } = body;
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
  return courses.filter((c) => c.level.toLowerCase() === String(level).toLowerCase());
}

export async function findById(id) {
  const courses = await readCourses();
  return courses.find((c) => c.id === id);
}

export async function create(body) {
  const courses = await readCourses();
  const now = new Date().toISOString();
  const course = { id: randomUUID(), ...pickFields(body), createdAt: now, updatedAt: now };
  courses.push(course);
  await writeCourses(courses);
  return course;
}

// PUT: old fields are removed, only id and createdAt stay.
export async function replace(id, body) {
  const courses = await readCourses();
  const index = courses.findIndex((c) => c.id === id);
  if (index === -1) return null;

  const { createdAt } = courses[index];
  const updatedAt = new Date().toISOString();
  courses[index] = { id, ...pickFields(body), createdAt, updatedAt };
  await writeCourses(courses);
  return courses[index];
}

// PATCH: old fields stay, the sent ones are changed.
export async function update(id, body) {
  const courses = await readCourses();
  const index = courses.findIndex((c) => c.id === id);
  if (index === -1) return null;

  const updatedAt = new Date().toISOString();
  courses[index] = { ...courses[index], ...pickFields(body), updatedAt };
  await writeCourses(courses);
  return courses[index];
}

export async function remove(id) {
  const courses = await readCourses();
  const index = courses.findIndex((c) => c.id === id);
  if (index === -1) return false;

  courses.splice(index, 1);
  await writeCourses(courses);
  return true;
}
