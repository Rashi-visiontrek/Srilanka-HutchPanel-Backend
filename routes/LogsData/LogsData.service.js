require('dotenv').config();

const { pool,poolToonflix, pool_bmd, pool_animax, pool_Digitize } = require('../../config/db');

module.exports = {
    getCount: (data, callback) => {
        const { startDate, endDate, serviceName } = data;

        const query = process.env.COUNT_SENT;


        pool.query(query, [startDate, endDate, serviceName], (error, results) => {
            if (error) {
                console.error('Error executing query:', error);
                return callback(error);
            }
            console.log("result", results)

            const count = results
            console.log("counts", count)
            callback(null, count);
        });
    },

    getAllLogs: (data, callback) => {
        const { startDate, endDate,serviceName } = data;


        const query = process.env.SELECT_ALL_LOGS
        .replace('<startdate>',startDate)
        .replace('<enddate>',endDate)


  let db_pool;

        if(serviceName == 'BMD'){
            db_pool = pool_bmd; 
        }
        else if(serviceName == 'Animax'){
            db_pool = pool_animax;
        }
        else{
            db_pool = pool_Digitize;
        }




        db_pool.query(query, [], (error, results) => {
            if (error) {
                console.error('Error executing query:', error);
                return callback(error);
            }
            console.log("result", results)

            const count = results
            console.log("LOGS DATA", count)
            callback(null, count);
        });
    },

  getAllToonflixLogs: (data, callback) => {
        const { startDate, endDate } = data;


        const query = process.env.SELECT_ALL_LOGS_TOONFLIX
        .replace('<startdate>',startDate)
        .replace('<enddate>',endDate)

        poolToonflix.query(query, [], (error, results) => {
            if (error) {
                console.error('Error executing query:', error);
                return callback(error);
            }
            console.log("result", results)

            const count = results
            console.log("LOGS DATA", count)
            callback(null, count);
        });
    },

    getserviceAllLogs: (data, callback) => {
        const { startDate, endDate,serviceName } = data;
console.log(serviceName)


// let db_pool;

// if(serviceName == 'Fitofyy' || 'Gameofyy' || 'KidsZonePro' ){ 
//     db_pool = pool_bmd;
// }
// else if (serviceName == 'Pearl Beauty'|| 'Lifestyll'){
//     db_pool=pool_animax;
// }
// else{
// db_pool=pool_Digitize;
// }

let db_pool;

if (['Fitofyy', 'Gameofyy', 'Kidszonepro'].includes(serviceName)) {
  db_pool = pool_bmd;
} else if (['Pearlbeuty', 'Lifestyyl'].includes(serviceName)) {
  db_pool = pool_animax;
} else if (['Quizbox', 'Zeropoint'].includes(serviceName)) {
  db_pool = pool_Digitize;
} else {

  throw new Error("Unknown serviceName: " + serviceName);
}



        const query = process.env.SERVICE_LOGS
        .replace('<startdate>',startDate)
        .replace('<enddate>',endDate)
        .replace('<serviceName>',serviceName)
        .replace('<startdate>',startDate)
        .replace('<enddate>',endDate)
        .replace('<serviceName>',serviceName)


        db_pool.query(query, [], (error, results) => {
            if (error) {
                console.error('Error executing query:', error);
                return callback(error);
            }
            console.log("result", results)

            const count = results
            console.log("LOGS DATA", count)
            callback(null, count);
        });
    },

  insertMisDataDigitize: (data, callback) => {
        const query = process.env.InsertMis;
    
        pool_Digitize.query(query, [], (error, results) => {
            if (error) {
                console.error('Error executing InsertMis query:', error);
                return callback(error);
            }
              
            callback(null, results);
        });
    },
     insertMisDataBmd: (data, callback) => {
        const query = process.env.InsertMis;
    
        pool_bmd.query(query, [], (error, results) => {
            if (error) {
                console.error('Error executing InsertMis query:', error);
                return callback(error);
            }
              
            callback(null, results);
        });
    },

     insertMisDataAnimax: (data, callback) => {
        const query = process.env.InsertMis;
    
        pool_animax.query(query, [], (error, results) => {
            if (error) {
                console.error('Error executing InsertMis query:', error);
                return callback(error);
            }
              
            callback(null, results);
        });
    },



};
