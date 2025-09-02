const multer = require('multer');
const xlsx = require('xlsx');
const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

// const { sendSMS } = require('../Subscribe/Subscribe.controller');

module.exports = {
    uploadFileMSISDN: (req, res,next) => {
      

        upload.single('file')(req, res, (err) => {
            if (err) {
                return res.status(500).send('Error uploading file.');
            }
            if (!req.file) {
                return res.status(400).send('No file uploaded.');
            }

              req.file=req.file
              return next();
         

           
        });
    }
};