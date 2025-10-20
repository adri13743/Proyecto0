import {pool} from "../db.js";
import argon2 from 'argon2';



export const getUsers = async (req,res) => {
    const result = await pool.query("SELECT * FROM users");
    res.json(result["rows"]);
};

export const getUser = async (req,res) => {
    const {id} = req.params;
    const {rows} = await pool.query("SELECT * FROM users WHERE user_id = $1",[id]);
    if (rows.length === 0){
        return res.status(404).json({message: "User not found"});
    }
    res.json(rows[0]);
};

export const deleteUser = async (req,res) => {
    const {id} = req.params;
    const userId = parseInt(id);
    const {rows} = await pool.query("DELETE FROM users WHERE user_id = $1 RETURNING *",[userId]);
    if (rows.length === 0){
        return res.status(404).json({message: "User not found"});
    }
    res.json(rows[0]);
}

export const activateUser = async (req,res) => {
    const {id} = req.params;
    const userId = parseInt(id);
    const {rows} = await pool.query("UPDATE users SET active = TRUE WHERE user_id = $1 RETURNING *",[userId]);
    if (rows.length === 0){
        return res.status(404).json({message: "User not found"});
    }
    res.json(rows[0]);
}

export const deactivateUser = async (req,res) => {
    const {id} = req.params;
    const userId = parseInt(id);
    const {rows} = await pool.query("UPDATE users SET active = FALSE WHERE user_id = $1 RETURNING *",[userId]);
    if (rows.length === 0){
        return res.status(404).json({message: "User not found"});
    }
    res.json(rows[0]);
}

export const updateUserEmail = async (req,res) => {
    const {id} = req.params;
    const userId = parseInt(id);
    const {email} = req.body;
    const {rows} = await pool.query("UPDATE users SET email = $1 WHERE user_id = $2 RETURNING *",[email,userId]);
    if (rows.length === 0){
        return res.status(404).json({message: "User not found"});
    }
    res.json(rows[0]);
}

const argonOptions = {
    type: argon2.argon2id, // Argon2id es el modo recomendado (híbrido)
    memoryCost: 65536,     // Costo de memoria (en KiB, 64MB)
    timeCost: 3,           // Costo de tiempo (iteraciones)
    parallelism: 4         // Hilos de CPU a usar
};

export const updateUserPassword = async (req,res) => {
    const { email, password } = req.body;
    const hashedPassword = await argon2.hash(password, argonOptions);
    const {rows} = await pool.query("UPDATE users SET password = $1 WHERE email = $2 RETURNING *",[hashedPassword,email]);
    if (rows.length === 0){
        return res.status(404).json({message: "User not found"});
    }
    res.json(rows[0]);
}

export const compareUserPass = async (req,res) => {
    const { email, password } = req.body;
    const {rows} = await pool.query("SELECT * FROM users WHERE email = $1",[email]);
    try {
        const user = rows[0];
        if (!user){
            return res.status(401).json({message: "Invalid credentials."});
        }
        const passwordMatch = await argon2.verify(user.password, password);
        if (!passwordMatch) {
                // La contraseña no coincide
                return res.status(401).json({ message: "Invalid credentials." });
        }
        const userResponse = {
            email: user.email,
            name: user.name 
  
            // Aquí iría el token JWT si lo estuvieras usando
        };
        res.status(200).json({ 
                message: "Password correct",
                user: userResponse
        });
    } catch (error) {// Error interno del servidor o de la base de datos
        console.error("Login error:", error);
        res.status(500).json({ message: "Internal server error." });
    }
};



