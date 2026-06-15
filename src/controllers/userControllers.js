import userServices from '../services/userServices.js';

const userControllers = {

    getUsers: async (req, res) => {
        const users = await userServices.getAllUsers();
        res.status(200).json(users)
    },

    getUserById: async (req, res) => {
        const id = req.params.id;
        const user = await userServices.getUserById(id);
        res.status(200).json(user)
    },

    createUser: async (req, res) => {
        const { username, email, password } = req.body
        const newUser = await userServices.createNewUser(username, email, password);
        res.status(201).json(newUser)
    },

    deleteUser: async (req, res) => {
        const id = req.params.id;
        const user = await userServices.deleteUserById(id);
        res.status(200).json(user)
    },

    updateUser: async (req, res) => {
        const id = req.params.id;
        const { username, email} = req.body
        const user = await userServices.updateUserById(username, email, id);
        res.status(200).json(user)
    },

    updateUserPassword: async (req, res) => {
        const id = req.params.id;
        const {newPassword, oldPassword} = req.body;
        const user = await userServices.updatePassword(newPassword, oldPassword, id)
        res.status(200).json(user)
    }
};


export default userControllers;
