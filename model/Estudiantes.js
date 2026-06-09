import { DataTypes } from 'sequelize';
import { sequelize } from '../db/conexion.js';

 export const Estudiante = sequelize.define(
  'Estudiantes',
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
    edad: {
      type: DataTypes.INTEGER,
        allowNull: false,
    },
    curso: {
        type: DataTypes.STRING,
        allowNull: false,
        
  },
    estado: {
        type: DataTypes.STRING,
        allowNull: false,   

},
    correo: {
        type: DataTypes.STRING,
        allowNull: false, 
        unique: true, 
    }
  },
  {
    tableName: 'estudiantes',
  }
);

