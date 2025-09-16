
// Forma actual
import express from 'express';

// Variables de entorno
import dotenv from 'dotenv';
dotenv.config();
// En commonjs
// const express = require('express');

import {sequelize}  from './models/connect.js';

try{
    await sequelize.authenticate()
    console.log('DB connected');
}catch(error)
{
    console.log('');
}


const app = express();

// Puerto --  pero ya esta en variables de entorno

const port = process.env.PORT  || 1000;

app.get('/', (req,res)=>{
    res.send("Hola saitago, ya pude arreglarlo en menos de 10 minutos jajajajjaja");
});

app.listen(port, ()=>{console.log(`http://localhost:${port}`)})