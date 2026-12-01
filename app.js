const express = require('express');
const soap = require('soap');
const http = require('http');
const soapService = require('./service/soapService');
const path = require('path');
const fs = require('node:fs');
const userRoutes = require('./routes/userRoutes');

// Crear servidor REST con Express
const app = express();
const REST_PORT = 3000;
app.use(express.json());


app.use('/api/users', userRoutes);

// Iniciar el servidor REST
app.listen(REST_PORT, () => {
    console.log(`Servidor REST ejecutándose en http://localhost:${REST_PORT}`);
});

// Crear servidor HTTP para el servicio SOAP
const SOAP_PORT = 3001;
const soapServer = http.createServer((req, res) => {
    res.end('Este es el servidor SOAP');
});

// Definir la ruta WSDL
const wsdlPath = path.join(__dirname, 'wsdl/service.wsdl');
const wsdl = fs.readFileSync(wsdlPath, 'utf8');

// Iniciar el servidor SOAP y enlazar el servicio SOAP
soapServer.listen(SOAP_PORT, () => {
    soap.listen(soapServer, '/wsdl', soapService.MyService, wsdl, () => {
        console.log(`Servidor SOAP ejecutándose en http://localhost:${SOAP_PORT}/wsdl`);
    });
});
