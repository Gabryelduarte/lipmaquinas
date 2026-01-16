const express = require('express');
const bodyParser = require('body-parser');
const programmer = require('./src/database/tables/programmer');
const database = require('./src/database/db');



const app = express();
const port = 5001;

app.use(express.static(__dirname));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.sendFile('index.html', {root: __dirname});
});


app.get('/syncDatabase', async (req, res) => {
    const database = require('./database/db');

    try{
        await database.sync();

        res.send(`Database successfully synced'ed`);
    } catch (error){
        res.send(error);
    }
});

app.listen(port, () => {
    console.log(`Now listening on port ${port}`);
});

app.post('/createProgrammer', async (req, res) => {
    try{
    const params = req.body;

    const properties = ['name', 'python', 'java', 'javascript'];

    valideteProperties(properties, params, 'every');

    const newProgrammer = await programmer.create({
        name: params. name, 
        python: params.python, 
        javascript: params.javascript, 
        java: params.java
    });

    res.send(newProgrammer);
    } catch (error) {
      res.send (error);
    }
    });


app.get ('/retrieveProgrammer', async (req, res) => {

    try {
     const params = req.query;
    
     if ('id' in params) {
        const record = await programmer.findByPk(params.id);
        
        if (record) {
            res.send(record);
        } else {
            res.send('No programmer found using received ID');
        }
        return;
    }
    const records = await programmer.findAll();
    
    res.send(records);
    
    } catch (error) {
        res.send(error);
    } 
});


const validateID = async (params) =>{
    
    try {
        if (!('id') in params) {
            throw `Missing 'id' in request body`;
        }
    
        const record = await programmer.findByPk(params.id);

        if (!record) {
            throw `Programmer ID not found.`;
        }

        return record;

    } catch (error) {

        throw error;
    
    }
}


app.put ('/updateProgrammer', async (req, res) => {

    try {

        const params = req.body;

        const record = await validateID(params);

        const properties = ['name', 'python', 'java', 'javascript'];

        validateProperties(properties, params, 'some');

        record.name = params.name || record.name;
        record.python = params.python || record.python;
        record.java = params.java || record.java;
        record.javascript = params.javascript || record.javascript;

    await record.save();

    res.send (`$(record.id} $(record.name} - Updated successfully`);

    } catch (error) {
        res.send (error);
}
});

app.delete('/deleteProgrammer', async (req, res) => {

    try {

        const params = req.body;

        const record = await validateID(params);

        record.destroy();

        res.send(`${record.id} ${record.name} - Deletedsuccessfully`);

} catch (error) {

res.send (error);
}

});


const validateProperties = (properties, params, fn) => {

    try {
        const check = properties[fn]((property) => {
            return property in params;
        });

        if (!check) {
            const propstr = properties.join(', ');
            throw `Request body doesn't have any of the following properties: ${propStr}`;
        }

        return true;
    } catch (error) {
        throw error;
    }
} 