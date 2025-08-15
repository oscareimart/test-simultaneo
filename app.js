const express = require('express');
const app = express();
const axios = require('axios');
const cors = require('cors');


app.use(express.json());

app.use(cors())
// const api = axios.create({
//     baseURL: apiUrl,
//     // headers: {
//     //     'Content-Type': 'application/json',
//     // }
// });

const makeRequestAsync = async () => {

}

const makeRequest = () => {

}

const processRequest = async ({ apiUrl, method, bodies = null, config = {}, async }) =>{

    if(async){
        for (let i = 0; i < bodies.length; i++) {
            makeRequestAsync(i, apiUrl, method, bodies[i]);
        }   
    }else{
        for (let i = 0; i < bodies.length; i++) {
            makeRequest(i, apiUrl, method, bodies[i]);
        }   
    }

    // return await api({
    //     url: apiUrl,
    //     method,
    //     data: bodies,
    //     ...config
    // })
}

app.post('/api/sendRequest', (req, res) => {

    if (!req.body || !req.body.apiUrl || !req.body.method) {
        return res.status(400).json({ error: 'Missing required fields: apiUrl, method' });
    }


    const { apiUrl, method, bodies, params, headers, async = true} = req.body;
    console.log(req.body);
    
    
    switch (method) {   
        case 'GET':
            processRequest({})
            
            break;
        case 'POST':
            // Handle POST request logic here
            break;
        case 'PUT':
            // Handle PUT request logic here
            break;
        default:
            return res.status(400).json({ error: 'Invalid method' });
    }

    res.json({ message: 'API is working!' });
});

app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});
