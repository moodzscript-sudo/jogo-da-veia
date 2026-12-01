const express=require("express"),http=require("http"),{Server}=require("socket.io"),path=require("path");
const app=express(),server=http.createServer(app),io=new Server(server);app.use(express.static(path.join(__dirname,"public")));require("./velha")(io.of("/velha"));require("./damas")(io.of("/damas"));server.listen(process.env.PORT||3000,"0.0.0.0");
