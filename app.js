var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var cors = require('cors');
const cron = require('node-cron');

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
var countsent = require('./routes/LogsData/LogsData.route');

const {uploadFileMSISDN}=require("./uploadMiddleware/uploadFile")
const getFile=require('./routes/DND/DND.route');
const { insertMisDataAnimax, insertMisDataBmd, insertMisDataDigitize } = require('./routes/LogsData/LogsData.service');
var app = express();

// Enable CORS for all routes
app.use(cors()); // Allow all origins
// or you can specify options like this:
app.use(cors({ origin: 'http://localhost:5173' }));

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'jade');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.static(path.join(__dirname, 'build')));
// app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/',countsent);
app.use('/getFile',uploadFileMSISDN,getFile)

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'build', 'index.html'));
});


cron.schedule('* * * * *', () => {
 console.log('? [CRON] Running InsertMisData every 1 minute...');

  insertMisDataDigitize({}, (error, result) => {
     if (error) {
         console.error('? [CRON] InsertMisData error:', error);
      } else {
         console.log('? [CRON] InsertMisData success:');
     }
  });
});





//cron.schedule('* * * * *', () => {
//  console.log('? [CRON] Running InsertMisData every 1 minute...');

//  insertMisDataBmd({}, (error, result) => {
//      if (error) {
//          console.error('? [CRON] InsertMisData error:', error);
//      } else {
//          console.log('? [CRON] InsertMisData success:');
//      }
//  });
//});



cron.schedule('* * * * *', () => {
  console.log('? [CRON] Running InsertMisData every 1 minute...');

  insertMisDataAnimax({}, (error, result) => {
      if (error) {
         console.error('? [CRON] InsertMisData error:', error);
     } else {
         console.log('? [CRON] InsertMisData success:');
     }
  });
});


// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;
