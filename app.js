const express = require("express");
const path = require("path");
const fs = require("fs");

const app = express();
const PORT = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// CV andmed loetakse JSON-failist ja edastatakse EJS-mallile.
app.get("/", (req, res, next) => {
  try {
    const cv = JSON.parse(fs.readFileSync(path.join(__dirname, "cv.json"), "utf8"));
    res.render("index", { cv: cv });
  } catch (error) {
    next(error);
  }
});

// Varasema CV kujundus ja pildikarussell jäävad kasutusele.
app.get("/style.css", (req, res) => {
  res.sendFile(path.join(__dirname, "style.css"));
});
app.get("/script.js", (req, res) => {
  res.sendFile(path.join(__dirname, "script.js"));
});
app.use("/pildid", express.static(path.join(__dirname, "pildid")));

app.listen(PORT, "0.0.0.0", () => {
  console.log("CV server töötab pordil " + PORT);
});
