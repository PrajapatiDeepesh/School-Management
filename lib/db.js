import mysql from "mysql2/promise";

export async function connectDB() {
  const connection = await mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "Prajapati@deepesh150898",
    database: "schoolDB",
  });
  return connection;
}
