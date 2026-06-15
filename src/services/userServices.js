import * as db from '../config/database.js'
import bcrypt from 'bcrypt'

const userServices = {

    getAllUsers: async () =>{
        const results = await db.pool.query('SELECT * FROM users ORDER BY id ASC')
        return results.rows;
    },

    getUserById: async (id) => {
        const results = await db.pool.query('SELECT * FROM users WHERE id = $1',
        [id]);
        return results.rows[0];
    },

    createNewUser: async (username, email, password) => {
        const saltRounds = 10
        const hashedPassword = await bcrypt.hash(password, saltRounds)
        const results = await db.pool.query(
        'INSERT INTO users (username, email, password_hash) VALUES ($1, $2, $3) RETURNING *',
        [username, email, hashedPassword]
        );
        return results.rows[0];
    },

    deleteUserById: async (id) => {
        const results = await db.pool.query('DELETE FROM users WHERE id = $1',
        [id]);
        return { message: 'Utilisateur supprimer'};
    },

    updateUserById: async (username, email, id) => {
        const results = await db.pool.query('UPDATE users SET username = $1, email = $2 WHERE id = $3', 
        [username,email,id,]);
        return { message: `L'utilisateur a bien était modifier`};
    },

    updatePassword: async (newPassword, oldPassword, id) => {
        const result = await db.pool.query(
        'SELECT password_hash FROM users WHERE id = $1',
        [id]
        );
        const user = result.rows[0]
        if (!user) {
            return {message: "Utilisateur non trouver"}
        }
        const isValid = await bcrypt.compare(oldPassword, user.password_hash)
        if (!isValid) {
        return { message: 'Ancien mot de passe incorrect.' };
        }
        const hashedPassword = await bcrypt.hash(newPassword, 10)
        await db.pool.query(
        'UPDATE users SET password_hash = $1 WHERE id = $2',
        [hashedPassword, id]
        );
        return { message: 'Le mot de passe a bien étais modifier.' };
    }
}

export default userServices;