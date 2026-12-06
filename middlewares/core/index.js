const { Router, static } = require("express");

const { json } = require("body-parser");

const cors = require("cors");

const path = require("path");

const helmet = require("helmet");
const hpp = require("hpp");
const rateLimiting = require("express-rate-limit");


const app = Router();
//Security Headers (helmet)
app.use(helmet()); 
//Prevent http params pollution
app.use(hpp());
//Prevent XSS (Cross Site Scripting) attacks
//app.use(xss());

const limiter = rateLimiting({
  windowMs: 15 * 60 * 1000,
  max: 100,
  keyGenerator: (req, res) => {
    return rateLimiting.ipKeyGenerator(req);
  },
});
//Rate Limiting
app.use(limiter);
app.use(cors());

app.use(json({ limit: "999999999kb" }));


module.exports = app;
