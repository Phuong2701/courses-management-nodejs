const routerNews = require('./news');
const routerSite = require('./site');
const routerCourses = require('./courses');
const routerMe = require('./me');


function route(app){
    app.use('/me',routerMe);
    app.use('/courses',routerCourses);
    app.use('/news',routerNews);
    app.use('/',routerSite);
}

module.exports = route;