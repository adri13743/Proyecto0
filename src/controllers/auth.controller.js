import {createToken} from "../libs/jwt.js";
import {pool} from "../db.js";
import argon2 from 'argon2';

const argonOptions = {
    type: argon2.argon2id, // Argon2id es el modo recomendado (híbrido)
    memoryCost: 65536,     // Costo de memoria (en KiB, 64MB)
    timeCost: 3,           // Costo de tiempo (iteraciones)
    parallelism: 4         // Hilos de CPU a usar
};
export const register = async (req,res) => {
    const { name,email,password } = req.body;
    if (!name || !email || !password) {
        return res.status(400).json({ message: "Name, email, and password are required." });
    }
    try{
        const {rows: findUser} = await pool.query("SELECT * FROM users WHERE email = $1",[email]);
        const existingUser = findUser[0]; 
        if (existingUser){
            return res.status(400).json({message: "The email is already in use."});
        }
        const hashedPassword = await argon2.hash(password, argonOptions);
        const {rows: createUser} = await pool.query(
        "INSERT INTO users ( name, email,password, role, active) VALUES ( $1, $2, $3, $4, false) RETURNING *"
        ,[name,email,hashedPassword,"client"]);
        const newUser = createUser[0]; 
        const token = await createToken({id: newUser.user_id});
        res.cookie("token",token);
        const userResponse = {
            email:  newUser.email,
            name:  newUser.name
            // Aquí iría el token JWT si lo estuvieras usando
        };
        return res.status(201).json({ 
            message: "Registration successful.",
            user: userResponse
        });
    } catch (error) {
    res.status(500).json({ message: error.message });
    }
}

export const login = async (req,res) => {
    const { email, password } = req.body;
    // Validación de campos obligatorios
    if (!email || !password) {
        return res.status(400).json({ message: "Email and password are required." });
    }
    try {
        const {rows} = await pool.query("SELECT * FROM users WHERE email = $1",[email]);
        const user = rows[0];
        if (!user){
            return res.status(401).json({message: "Invalid credentials."});
        }
        const passwordMatch = await argon2.verify(user.password, password);
        if (!passwordMatch) {
                // La contraseña no coincide
                return res.status(401).json({ message: "Invalid credentials." });
        }
        const token = await createToken({id: user.user_id});
        res.cookie("token",token);
        const userResponse = {
            email: user.email,
            name: user.name
            // Aquí iría el token JWT si lo estuvieras usando
        };
        res.status(200).json({ 
                message: "Login successful.",
                user: userResponse
        });
    } catch (error) {// Error interno del servidor o de la base de datos
        console.error("Login error:", error);
        res.status(500).json({ message: "Internal server error." });
    }
};



export const logout = async (req,res) => {
    // Limpiar o invalidar la cookie del token
    res.cookie("token", "", { 
        expires: new Date(0), // Establece la fecha de expiración en el pasado
        httpOnly: true,       // Establecer `httpOnly` para que lea solo el server la cookie
        secure: process.env.NODE_ENV === 'production', // Usar `secure` en producción para  seguridad
        sameSite: 'Strict'    // Establecer `sameSite` para  seguridad
    });
    return res.status(200).json({ message: "Logout successful." }); 
}