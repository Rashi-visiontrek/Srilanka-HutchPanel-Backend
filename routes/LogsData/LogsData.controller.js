const { getCount ,getAllLogs,getserviceAllLogs,getAllToonflixLogs} = require('./LogsData.service');

module.exports = {
    countSent: (req, res) => {
        const { startDate, endDate, serviceName } = req.body;
        console.log("req body", req.body);
      
      
        if (!startDate || !endDate || !serviceName) {
            return res.status(400).json({ error: 'Missing required fields: startDate, endDate, and serviceName.' });
        }

       
        getCount({ startDate, endDate, serviceName }, (error, count) => {
            if (error) {
                console.error('Error getting count:', error);
                return res.status(500).json({ error: 'An error occurred while retrieving the count.' });
            }

          
            res.json({ data: count });
        });
    },

    AllLoogsData: (req, res) => {
        const { startDate, endDate,serviceName } = req.body;
        console.log("req body", req.body);
      
      
        if (!startDate || !endDate ) {
            return res.status(400).json({ error: 'Missing required fields: startDate, endDate, and serviceName.' });
        }

       
        getAllLogs({ startDate, endDate,serviceName }, (error, count) => {
            if (error) {
                console.error('Error getting count:', error);
                return res.status(500).json({ error: 'An error occurred while retrieving the count.' });
            }

          
            res.json({ data: count });
        });
    },



  AllLoogsToonflixData: (req, res) => {
        const { startDate, endDate } = req.body;
        console.log("req body", req.body);
      
      
        if (!startDate || !endDate ) {
            return res.status(400).json({ error: 'Missing required fields: startDate, endDate, and serviceName.' });
        }

       
        getAllToonflixLogs({ startDate, endDate }, (error, count) => {
            if (error) {
                console.error('Error getting count:', error);
                return res.status(500).json({ error: 'An error occurred while retrieving the count.' });
            }

          
            res.json({ data: count });
        });
    },

    AllserviceData: (req, res) => {
        const { startDate, endDate ,serviceName} = req.body;
        console.log("req body", req.body);
      
      
        if (!startDate || !endDate ) {
            return res.status(400).json({ error: 'Missing required fields: startDate, endDate, and serviceName.' });
        }

       
        getserviceAllLogs({ startDate, endDate ,serviceName}, (error, count) => {
            if (error) {
                console.error('Error getting count:', error);
                return res.status(500).json({ error: 'An error occurred while retrieving the count.' });
            }

          
            res.json({ data: count });
        });
    },
};
