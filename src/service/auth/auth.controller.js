import { comparePassword } from "../../utils/bcrypt.js";
import { User } from "../../entities/Users.js";
import { getJwtToken } from "../../utils/jwt.js";



export const login = async (req) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ where: { email } });

        if (!user) {
            throw new Error('User not found');
        }

        const isPasswordValid = await comparePassword(password, user.password);

        if (!isPasswordValid) {
            throw new Error('Invalid password');
        }

        const payload = getTokenInstance(user);
        const token = getJwtToken(payload);

        return {
            id: user.id,
            email: user.email,
            name: user.name,
            role_id: user.role_id,
            token,
        };
    } catch (error) {
        throw new Error(error.message);
    }
}

const getTokenInstance = (user) => {
    const payload = {
        id: user.id,
        name: user.name,
        email: user.email,
        role_id: user.role_id,
    };
    return payload;
}