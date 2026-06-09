
import { DataTypes } from 'sequelize';
import { sequelize } from '../db/conexion.js';

 export const Producto = sequelize.define(
  'Productos',
  {
    id: {
        type:DataTypes.INTEGER,
        autoIncrement:true,
        primaryKey:true
    },
    nombre_producto: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    precio: {
      type: DataTypes.DOUBLE,
        allowNull: false,
    },
    cantidad: {
        type: DataTypes.INTEGER,
        allowNull: false,
    
  },
},
{
    tableName: 'productos',
}
);

