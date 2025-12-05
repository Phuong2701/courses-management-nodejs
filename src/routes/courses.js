
const express= require('express');
const router = express.Router();
const routerCourses = require('../app/controllers/CoursesController');


router.get('/create',routerCourses.create);
router.get('/:id/update',routerCourses.update);
router.put('/:id',routerCourses.edit);
router.patch('/:id/restore',routerCourses.restore);
router.post('/handle-delete-all',routerCourses.deleteAll);
router.delete('/:id',routerCourses.delete);
router.delete('/:id/force',routerCourses.deleteForce);
router.post('/stored',routerCourses.stored);
router.get('/:slug',routerCourses.show);


module.exports = router;