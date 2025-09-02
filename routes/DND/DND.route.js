
const {getMsisdnFile } = require("./DND.controller");

const router = require("express").Router();

router.post("/",getMsisdnFile);

module.exports = router;


