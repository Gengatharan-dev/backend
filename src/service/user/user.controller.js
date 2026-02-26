import { UserRole } from "../../entities/UserRole.js";
import { User } from "../../entities/Users.js";
import { generateUUID } from "../../utils/uuid.js";



export const addUser = async (req) => {
    try {
        const { email } = req.body;

        const userExists = await User.findOne({ where: { email } });

        if (userExists) {
            throw new Error('Email already exists');
        }

        const user = getAddUserInstance(req.body);

        await User.create(user);
        return {
            isAdded: true
        };
    } catch (error) {
        throw new Error(error.message);
    }
}

const getAddUserInstance = (req) => {
    const user = {
        id: generateUUID(),
        name: req.name,
        email: req.email,
        role_id: req.role_id,
    };
    return user;
}

export const updateUser = async (req) => {
    const { id } = req.params;

    try {
        if (!id) throw new Error('Id is required');
        const user = await User.findOne({ where: { id } });

        if (!user) throw new Error('User not found');

        user = getUpdateUserInstance(req.body);

        await User.update(user, { where: { id } });
        return {
            isUpdated: true
        };

    } catch (error) {
        throw new Error(error.message);
    }
}

const getUpdateUserInstance = (body) => {
    const user = {
        name: body.name,
        email: body.email,
        role_id: body.role_id,
    };
    return user;
}

export const deleteUser = async (req) => {
    const { id } = req.params;

    try {
        if (!id) throw new Error('Id is required');
        const user = await User.findOne({ where: { id } });

        if (!user) throw new Error('User not found');

        await User.destroy({ where: { id } });
        return {
            isDeleted: true
        };

    } catch (error) {
        throw new Error(error.message);
    }
}

export const getUsers = async (req) => {
    try {
        const dbUsers = await User.findAll({
            attributes: ['id', 'name', 'email', 'role_id'],
            raw: true,
            includes: [{
                model: UserRole,
                as: 'userRole',
                attributes: ['id', 'name']
            }]
        });
        const users = getUsersInstance(dbUsers);
        return { users };

    } catch (error) {
        throw new Error(error.message);
    }
};

const getUsersInstance = (users) => {

    return users.map(user => {
        return {
            id: user.id,
            name: user.name,
            email: user.email,
            roleId: user.userRole.id,
            roleName: user.userRole.name,
        };
    });
}