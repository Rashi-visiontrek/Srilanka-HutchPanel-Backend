const {countSent,AllLoogsData,AllserviceData ,AllLoogsToonflixData} = require("./LogsData.controller");

const router = require("express").Router();

router.post("/countsent",countSent);
router.post("/logsdata",AllLoogsData);
router.post("/servicelogs",AllserviceData);
router.post("/toonflixlogs",AllLoogsToonflixData);

module.exports = router;
