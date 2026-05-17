const pool = require("../config/db");

const bcrypt = require("bcryptjs");

const jwt = require("jsonwebtoken");

exports.register = async(req,res)=>{

    try{

        const {
            name,
            email,
            password
        } = req.body;

        const userExists =
            await pool.query(
                `
                SELECT *
                FROM users
                WHERE email=$1
                `,
                [email]
            );

        if(userExists.rows.length > 0){

            return res.status(400).json({
                message:
                "Usuario ya existe"
            });

        }

        const hashedPassword =
            await bcrypt.hash(
                password,
                10
            );

        const result =
            await pool.query(
                `
                INSERT INTO users
                (
                    name,
                    email,
                    password
                )
                VALUES ($1,$2,$3)
                RETURNING *
                `,
                [
                    name,
                    email,
                    hashedPassword
                ]
            );

        const user =
            result.rows[0];

        const token =
            jwt.sign(
                {
                    id:user.id
                },
                process.env.JWT_SECRET,
                {
                    expiresIn:"7d"
                }
            );

        res.json({
            token,
            user
        });

    }catch(error){

        console.error(error);

        res.status(500).json({
            message:"Error server"
        });

    }

};

exports.login = async(req,res)=>{

    try{

        const {
            email,
            password
        } = req.body;

        const result =
            await pool.query(
                `
                SELECT *
                FROM users
                WHERE email=$1
                `,
                [email]
            );

        if(result.rows.length === 0){

            return res.status(400).json({
                message:
                "Usuario no encontrado"
            });

        }

        const user =
            result.rows[0];

        const validPassword =
            await bcrypt.compare(
                password,
                user.password
            );

        if(!validPassword){

            return res.status(400).json({
                message:
                "Contraseña incorrecta"
            });

        }

        const token =
            jwt.sign(
                {
                    id:user.id
                },
                process.env.JWT_SECRET,
                {
                    expiresIn:"7d"
                }
            );

        res.json({
            token,
            user
        });

    }catch(error){

        console.error(error);

        res.status(500).json({
            message:"Error server"
        });

    }

};