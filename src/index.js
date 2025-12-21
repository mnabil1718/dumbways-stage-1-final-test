import hbs from "hbs";
import path from "path";
import express from 'express';
import { fileURLToPath } from "url";
import compression from "compression";
import { downloadFileHandler, getIndexPageHandler } from "./handlers.js";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
hbs.registerHelper('eq', function (a, b) {
  return a === b;
});
hbs.registerPartials(path.join(__dirname, "views", "partials"));

const port = 3000;

const app = express();

// disables TCP buffering (Nagle), see: 
// https://stackoverflow.com/questions/46187958/express-js-static-content-download-delay
app.use(function (req, res, next) {
  req.socket.setNoDelay(true);
  next();
});

app.set('view engine', 'hbs');
app.set("views", path.join(__dirname, "src", "views"));

app.use("/static", express.static(path.join(__dirname, "src", "public")));


app.get("/download/:filename", downloadFileHandler);
app.get("/", getIndexPageHandler);

app.listen(port, () => {
  console.log(`Express js application is listening on port ${port}...`);
});