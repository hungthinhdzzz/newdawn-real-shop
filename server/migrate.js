require("dotenv").config();const db=require("./db");db.initDb().then(()=>{console.log("Database schema ready.");process.exit(0)}).catch(e=>{console.error(e);process.exit(1)});
