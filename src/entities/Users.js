import { DataTypes, Sequelize } from "sequelize";
import { sequelize } from "../database.js";
import { UserRole } from "./UserRole.js";


export const User = sequelize.define('users', {
    id: {
        type: DataTypes.UUIDV4,
        primaryKey: true,
        allowNull: false,
    },
    name: {
        type: DataTypes.TEXT,
        allowNull: false,
    },
    email: {
        type: DataTypes.TEXT,
        allowNull: false,
    },
    password: {
        type: DataTypes.TEXT,
        allowNull: true,
    },
    role_id: {
        type: DataTypes.INTEGER,
        references: {
            model: UserRole,
            key: 'id'
        },
        allowNull: false,
    },
    created_at: {
        type: DataTypes.DATE,
        defaultValue: Sequelize.NOW,
        allowNull: false,
    },
    updated_at: {
        type: Sequelize.DATE,
        allowNull: true,
    }
}, {
    timestamps: false
});