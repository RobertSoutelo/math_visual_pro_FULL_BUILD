const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/auth/login",(req,res)=>{
  res.json({token:"demo-token"});
});

app.listen(3001,()=>console.log("rodando"));
