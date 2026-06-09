
import { DataTypes } from 'sequelize';
import { sequelize } from '../db/conexion.js';

 export const Persona = sequelize.define(
  'Personas',
  {
    id: {
        type:DataTypes.INTEGER,
        autoIncrement:true,
        primaryKey:true
    },
    nombre: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    apellido: {
      type: DataTypes.STRING,
        allowNull: false,
    },
    cedula: {
        type: DataTypes.INTEGER,
        allowNull: false,
        unique: true,     
  },
},
{
    tableName: 'personas',
}
);

