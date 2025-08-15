const axios = require('axios');
// const requests = require('./bodies.json');
const services = require('./services.json');
const readline = require('readline');
const dotenv = require('dotenv');
const https = require('https');
dotenv.config();
const URL_API = process.env.URL_API || 'http://localhost:8080/';
const TOKEN_APP = process.env.TOKEN_APP || 'ASDASDAS';
const agent = new https.Agent({
    rejectUnauthorized: false // Desactiva la verificación del certificado SSL
});

let serviceSelected = null;

// const TOTAL_REQUESTS = requests.length;

const promtServiceSelected = new Promise((resolve) => {
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });
    rl.question('Seleccione Servicio para probar:\n\n', (answer) => {
        // serviceSelected = services[parseInt(answer) - 1];
        resolve(answer);
    });

});


(async () => {
    console.log('----------------------------------------');
    console.log('████████╗███████╗███████╗████████╗     ██████╗ ████████╗');
    console.log('╚══██╔══╝██╔════╝██╔════╝╚══██╔══╝    ██╔═══██╗╚══██╔══╝');
    console.log('   ██║   █████╗  ███████╗   ██║   ██╗ ██║   ██║   ██║   ');
    console.log('   ██║   ██╔══╝  ╚════██║   ██║   ╚═╝ ██║   ██║   ██║   ');
    console.log('   ██║   ███████╗███████║   ██║       ╚██████╔╝   ██║   ');
    console.log('   ╚═╝   ╚══════╝╚══════╝   ╚═╝        ╚═════╝    ╚═╝   ');
    console.log('                        T E S T - O T  v1.0');
    console.log('----------------------------------------');
    console.log('🔧 Test Simultáneo de Servicios API de Asistencia');
    console.log('----------------------------------------');
    console.log('Gracias por probar nuestra aplicación.\n');

    console.log('Servicios Cargados:');
    services.forEach((request, index) => {
        console.log(`🔹 Servicio ${index + 1}: ${request.path} - ${request.method}`);
    });
    console.log('----------------------------------------\n');
    console.log('Seleccione el servicio que desea probar (1, 2, 3...):\n');
    serviceSelected = await promtServiceSelected;
    
    console.log(`Servicio seleccionado: ${serviceSelected ? `${URL_API}${services[serviceSelected - 1]?.path}` : 'Ninguno'}`);

    console.log('----------------------------------------');
    console.log('Se ejecutaran la prueba esta de acuerdo?:\n\n1. Si\n2. No\n');
    const rl_ = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });
    rl_.question('Seleccione Opción: ', (answer) => {
        if (answer === '1') {
            console.log('✅ Iniciando prueba...');
            const apiUrl = `${URL_API}${services[serviceSelected - 1]?.path}`;
            const method = services[serviceSelected - 1]?.method;
            const bodies = require(`./${services[serviceSelected - 1]?.bodies}`);//`${URL_API}${services[serviceSelected - 1]?.bodies}`;
            run({apiUrl,method, bodies});
        } else {
            console.log('❌ Prueba cancelada.');
        }
        rl_.close();
    });

})();



function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}


async function makeRequest(i, apiUrl,method, body) {
    // console.log(`body: ${JSON.stringify(body)}`);
    const start = Date.now();
    // await delay(3000); // Espera 1 segundo entre cada solicitud
    // console.log(TOKEN_APP);

    switch (method) {
        case 'GET':
            break;
        case 'POST':
            await axios.post(apiUrl, body, {
                httpsAgent: agent,
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${TOKEN_APP}`
                }
            })
            .then((response) => {
                const duration = Date.now() - start;
                console.log(`[${i}] ✅ Respuesta recibida`);
                console.log(`Tiempo total: ${duration} ms`);
                console.log(response.data);
            })
            .catch((error) => {
                const duration = Date.now() - start;
                console.error(`[${i}] ❌ Error: ${error.message}`);
                console.error(`Tiempo total: ${duration} ms`);
                console.error(error.response ? error.response.data : 'Sin datos');
            });

            break
        case 'PUT':
            await axios.put(apiUrl, body, {
                httpsAgent: agent,
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${TOKEN_APP}`
                }
            })
            .then((response) => {
                const duration = Date.now() - start;
                console.log(`[${i}] ✅ Respuesta recibida`);
                console.log(`Tiempo total: ${duration} ms`);
                console.log(response.data);
            })
            .catch((error) => {
                const duration = Date.now() - start;
                console.error(`[${i}] ❌ Error: ${error.message}`);
                console.error(`Tiempo total: ${duration} ms`);
                console.error(error.response ? error.response.data : 'Sin datos');
            });
            break;
    }
}

async function run({apiUrl, method, bodies}) {
    for (let i = 1; i <= bodies.length-1 ; i++) {
        await makeRequest(i,apiUrl,method,bodies[i]); // 🔥 Lanza sin esperar
    }   
}

//run();
