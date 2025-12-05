const express = require("express");
const path = require("path");
const app = express();
const morgan = require("morgan");
const handlebars = require("express-handlebars");
const methodOverride = require("method-override");
const SortMiddleWare = require("./app/middleware/SortMiddleWare");
const db = require("./config/db");
const port = 3000;

const route = require("./routes");

//HTTP logger request
app.use(morgan("combined"));

//Method Override
app.use(methodOverride("_method"));

//Static files
app.use(express.static(path.join(__dirname, "public")));

//Template engines
app.engine(
  "hbs",
  handlebars.engine({
    extname: ".hbs",
    helpers: {
      sum: (a, b) => a + b,
      sortable: (field, sort) => {



        return `<a href="?_sort&colum=name&type=desc">
                   <i class="bi bi-caret-down-square"></i>
                </a>`;
      },
    },
  })
);
app.set("view engine", "hbs");
app.set("views", "./src/resource/views");

//parse body
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Custom middleware
app.use(SortMiddleWare);

//Connection DB
db.connect();

route(app);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
