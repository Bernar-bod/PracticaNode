import express from 'express'
import { sequelize } from './db/conexion.js';
import { Persona } from './model/PersonaModel.js';
import { Producto } from './model/ProductoModel.js';


const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('Hello World!')
})

const main= async () =>{
    try {
      await sequelize.authenticate();
      await sequelize.sync({ force: true });
      console.log('Connection has been established successfully.');
      app.listen(port, () => {
        console.log(`Servidor corriendo en el puerto ${port}`)
      })
  } catch (error) {
      console.error(`Error ${error}`);
  }
}
main();