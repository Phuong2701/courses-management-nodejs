const Course = require("../models/Course");
const { multipleMongooseToObject } = require("../../util/mongoose");
class MeController {
  stored(req, res, next) {


      let courseQuery = Course.find({});

      // res.json(res.locals._sort);
      // if(req.query._sort !== undefined){
      //     courseQuery = courseQuery.sort({
      //         [req.query.colum]:req.query.type
      //     })
      // }

    Promise.all([
      courseQuery,
      Course.countDocumentsWithDeleted({ deleted: true }),
    ])
      .then(([courses, deleteCount]) => {
        res.render("me/stored-courses", {
          deleteCount,
          courses: multipleMongooseToObject(courses),
        });
      })
      .catch(next);
  }

  trash(req, res, next) {
    Course.findWithDeleted({ deleted: true })
      .then((courses) =>
        res.render("me/trash-courses", {
          courses: multipleMongooseToObject(courses),
        })
      )
      .catch(next);
  }
}

module.exports = new MeController();
