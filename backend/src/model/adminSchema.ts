import sequelize from "../config/db";
import { DataTypes } from "sequelize";


const Admin = sequelize.define('admins', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false,
        field: 'name'
    },
    role: {
        type: DataTypes.ENUM('Admin', 'SuperAdmin', 'User'),
        allowNull: false,
        field: 'role'
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        field: 'email'
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false,
        field: 'password'
    },
    status: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true,
        field: 'status'
    }
}, {
    timestamps: true,
    underscored: true,
    freezeTableName: true,
})

export default Admin;