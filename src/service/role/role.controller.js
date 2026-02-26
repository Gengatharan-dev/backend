import { UserRole } from "../../entities/UserRole.js";



export const addRole = async (req) => {
    try {
        const { name } = req.body;

        const roleExists = await UserRole.findOne({ where: { name } });

        if (roleExists) {
            throw new Error('Role name already exists');
        }

        const role = getAddRoleInstance(req.body);

        await UserRole.create(role);
        return {
            isAdded: true
        };
    } catch (error) {
        throw new Error(error.message);
    }
}

const getAddRoleInstance = (req) => {
    const role = {
        name: req.name,
    };
    return role;
}

export const updateRole = async (req) => {
    const { id } = req.params;

    try {
        if (!id) throw new Error('Id is required');
        const role = await UserRole.findOne({ where: { id } });

        if (!role) throw new Error('Role not found');

        role = getUpdateRoleInstance(req.body);

        await UserRole.update(role, { where: { id } });
        return {
            isUpdated: true
        };

    } catch (error) {
        throw new Error(error.message);
    }
}

const getUpdateRoleInstance = (body) => {
    const newRole = {
        name: body.name,
    };
    return newRole;
}

export const deleteRole = async (req) => {
    const { id } = req.params;

    try {
        if (!id) throw new Error('Id is required');
        const role = await User.findOne({ where: { id } });

        if (!role) throw new Error('Role not found');

        await UserRole.destroy({ where: { id } });
        return {
            isDeleted: true
        };

    } catch (error) {
        throw new Error(error.message);
    }
}

export const getRoles = async (req) => {
    try {
        const dbUsers = await UserRole.findAll({
            where: { is_active: true, is_root: false },
            attributes: ['id', 'name', 'is_active'],
            raw: true,
        });
        const roles = getRolesInstance(dbUsers);
        return { roles };

    } catch (error) {
        throw new Error(error.message);
    }
};

const getRolesInstance = (users) => {

    return users.map(user => {
        return {
            id: user.id,
            name: user.name,
            isActive: user.is_active,
        };
    });
}