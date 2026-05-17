const express = require("express");

const cors = require("cors");

const http = require("http");

const { Server } = require("socket.io");

const multer = require("multer");

const path = require("path");

require("dotenv").config();

const pool = require("./config/db");

const authRoutes =
require("./routes/authRoutes");

const app = express();

const server =
http.createServer(app);

const io =
new Server(server,{
    cors:{
        origin:"*"
    }
});

app.use(cors());

app.use(express.json());

app.use(
    "/api/auth",
    authRoutes
);

app.use(
    "/uploads",
    express.static("uploads")
);

const storage =
multer.diskStorage({

    destination:function(req,file,cb){

        cb(
            null,
            "uploads/"
        );

    },

    filename:function(req,file,cb){

        cb(
            null,
            Date.now() +
            path.extname(
                file.originalname
            )
        );

    }

});

const upload =
multer({
    storage
});

io.on(
    "connection",
    (socket)=>{

        console.log(
            "🔥 Usuario conectado"
        );

    }
);

app.get(
    "/",
    (req,res)=>{

        res.send(
            "BISS backend funcionando"
        );

    }
);

app.post(
    "/api/reports",
    upload.single("image"),
    async(req,res)=>{

        try{

            const {
                title,
                description,
                latitude,
                longitude,
                danger_level
            } = req.body;

            const image =
            req.file
            ?
            req.file.filename
            :
            null;

            const result =
            await pool.query(
                `
                INSERT INTO reports
                (
                    title,
                    description,
                    latitude,
                    longitude,
                    danger_level,
                    image
                )

                VALUES
                ($1,$2,$3,$4,$5,$6)

                RETURNING *
                `,
                [
                    title,
                    description,
                    latitude,
                    longitude,
                    danger_level,
                    image
                ]
            );

            io.emit(
                "reportCreated",
                result.rows[0]
            );

            res.json(
                result.rows[0]
            );

        }catch(error){

            console.log(error);

            res.status(500).json({
                error:error.message
            });

        }

    }
);

app.get(
    "/api/reports",
    async(req,res)=>{

        try{

            const result =
            await pool.query(
                `
                SELECT *
                FROM reports
                ORDER BY id DESC
                `
            );

            res.json(
                result.rows
            );

        }catch(error){

            console.log(error);

            res.status(500).json({
                error:error.message
            });

        }

    }
);

app.delete(
    "/api/reports/:id",
    async(req,res)=>{

        try{

            const {id} =
            req.params;

            await pool.query(
                `
                DELETE FROM reports
                WHERE id=$1
                `,
                [id]
            );

            res.json({
                message:
                "Reporte eliminado"
            });

        }catch(error){

            console.log(error);

            res.status(500).json({
                error:error.message
            });

        }

    }
);

const PORT =
process.env.PORT || 5000;

server.listen(
    PORT,
    ()=>{

        console.log(
            `🔥 Servidor puerto ${PORT}`
        );

    }
);