const multer = require('multer');
const xlsx = require('xlsx');
const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

const { insertintoDND } = require('./DND.service');

module.exports = {
    getMsisdnFile: async (req, res) => {
        console.log("Start =========");

        const uploadedFile = req.file;
        console.log('Uploaded file:', uploadedFile);

        try {
            const workbook = xlsx.read(uploadedFile.buffer, { type: 'buffer' });
            const sheetName = workbook.SheetNames[0];
            const worksheet = workbook.Sheets[sheetName];
            const data = xlsx.utils.sheet_to_json(worksheet, { header: 1 });

            console.log('Excel data:', data);

            let numbers = data.map(row => row[0]);

            const initialCount = numbers.length;
            console.log(`Initial count: ${initialCount}`);

            // Remove duplicates
            numbers = [...new Set(numbers)];

            const uniqueCount = numbers.length;
            console.log(`Unique count after removing duplicates: ${uniqueCount}`);

            // Process numbers with concurrency control
            const concurrencyLimit = 100;
            const promisePool = createPromisePool(numbers, processNumber, concurrencyLimit);

            await Promise.all(promisePool);

            res.status(200).json({ 
                message: 'File processed successfully', 
                initialCount, 
                uniqueCount, 
                data 
            });
        } catch (error) {
            console.error('Error reading Excel file:', error);
            res.status(500).send('Failed to read Excel file.');
        }
    }
};

function createPromisePool(numbers, processFn, concurrencyLimit) {
    let index = 0;
    const results = [];

    // Create a pool of promises with limited concurrency
    const pool = new Array(concurrencyLimit).fill().map(async () => {
        while (index < numbers.length) {
            const number = numbers[index++];
            try {
                const result = await processFn(number);
                results.push(result);
            } catch (err) {
                console.error(`Error processing number ${number}:`, err);
            }
        }
    });

    return pool;
}

async function processNumber(number) {
    return new Promise((resolve, reject) => {
        // Call the insertintoDND function to insert the number into the database
        insertintoDND(number, (err) => {
            if (err) {
                console.error('Error inserting into DND:', err);
                return reject('Failed to insert into DND');
            }
            console.log('DND entry successful for', number);
            resolve();
        });
    });
}
