import pg from "pg";
export const pool = new pg.Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'nutridb',
    password: '13743',
    port: "5432",
}); // lo exporto para hacer las consultas a bd se usa desde usrs.routes.js

//pool.query("SELECT * FROM users").then(result => {
    //console.log(result)
//}); // Pruebas
