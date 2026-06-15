import pg from 'pg'
import 'dotenv/config'
const { Pool } = pg
import bcrypt from 'bcrypt'

// database pool
const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    port: Number(process.env.DB_PORT),
})
// ----------------------



const getUsers = async (request, response) => {
    try {
        const results = await pool.query('SELECT * FROM users ORDER BY id ASC')
        response.status(200).json(results.rows)
    } catch (error) {
        throw error
    }
}


const getUserById = async (request, response) => {
    const id = parseInt(request.params.id, 10)

    try {
        const results = await pool.query('SELECT * FROM users WHERE id = $1', [id])
        response.status(200).json(results.rows)
    } catch (error) {
        throw error
    }
}

const createUser = async (request, response) => {
    const { username, email, password } = request.body

    const saltRounds = 10
    const hashedPassword = await bcrypt.hash(password, saltRounds)

    try {
        const results = await pool.query(
        'INSERT INTO users (username, email, password_hash) VALUES ($1, $2, $3) RETURNING *',
        [username, email, hashedPassword]
        )
        response.status(201).send(`User added with ID: ${results.rows[0].id}`)
    } catch (error) {
        throw error
    }
}


const updateUser = async (request, response) => {
    const id = parseInt(request.params.id, 10)
    const { username, email} = request.body

    try {
        await pool.query('UPDATE users SET username = $1, email = $2WHERE id = $3', [
        username,
        email,
        id,
        ])
        response.status(200).send(`User modified with ID: ${id}`)
    } catch (error) {
        throw error
    }
}
const updateUserPassword = async (request, response) => {
    const id = parseInt(request.params.id, 10)
    const { oldPassword, newPassword } = request.body

    try {
        const result = await pool.query(
        'SELECT password_hash FROM users WHERE id = $1',
        [id]
        )

        if (result.rows.length === 0) {
        return response.status(404).send("User introuvable")
        }

        const user = result.rows[0]

        // Verif old pass
        const isValid = await bcrypt.compare(oldPassword, user.password_hash)

        if (!isValid) {
        return response.status(401).send("Ancien mot de passe incorrect")
        }
        // ----------------
        
        const hashedPassword = await bcrypt.hash(newPassword, 10)

        await pool.query(
        'UPDATE users SET password_hash = $1 WHERE id = $2',
        [hashedPassword, id]
        )

        response.status(200).send(`Password updated for user ID: ${id}`)
    } catch (error) {
        console.error(error)
        response.status(500).send('Erreur serveur')
    }
}

const deleteUser = async (request, response) => {
    const id = parseInt(request.params.id, 10)

    try {
        await pool.query('DELETE FROM users WHERE id = $1', [id])
        response.status(200).send(`User deleted with ID: ${id}`)
    } catch (error) {
        throw error
    }
}

export {
    getUsers,
    getUserById,
    createUser,
    updateUser,
    updateUserPassword,
    deleteUser,
}