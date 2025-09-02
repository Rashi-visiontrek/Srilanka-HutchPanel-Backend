require('dotenv').config();
const { pool } = require('../../config/db');

module.exports = {
    insertintoDND: (msisdn, callback) => {
     
   
        const query = process.env.insertIntoDND.replace('<msisdn>', msisdn);

  

        pool.query(query, [], (err, result) => {
            if (err) {
                console.error('Error executing query:', err);
                if (callback) callback(err);
                return;
            }

            if (callback) callback(null, "Success");
        });
    }
};
