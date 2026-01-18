//const express = require("express");
//const { getWeather } = require("../controllers/weatherController");

//const router = express.Router();

//router.get("/:city", getWeather);

//module.exports = router;

const express = require("express");
const router = express.Router();

router.get("/:city", (req, res) => {
  res.json({ message: "Weather route working" });
});

module.exports = router;
