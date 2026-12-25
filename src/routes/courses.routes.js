import { Router } from 'express';
import {
  createCourse,
  deleteCourse,
  getCourse,
  listCourses,
  replaceCourse,
  updateCourse,
} from '../controllers/courses.controller.js';
import { methodNotAllowed } from '../middleware/methodNotAllowed.js';
import { validate } from '../middleware/validate.js';
import { validateCourse } from '../models/courses.model.js';

const router = Router();

router
  .route('/')
  .get(listCourses)
  .post(validate(validateCourse), createCourse)
  .all(methodNotAllowed('GET, POST'));

router
  .route('/:id')
  .get(getCourse)
  .put(validate(validateCourse), replaceCourse)
  .patch(validate(validateCourse, true), updateCourse)
  .delete(deleteCourse)
  .all(methodNotAllowed('GET, PUT, PATCH, DELETE'));

export default router;
