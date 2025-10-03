const net =  require("net");
const modbus = require("jsmodbus");
const { buffer } = require("stream/consumers");

const server1 = new net.Server(); //creating a server

const server = new modbus.server.TCP(server1, {holding:Buffer.alloc(200)}); //creating modbus server, 200 means 50 register of 2 types


server.on("connection", (client)=>{
    console.log("Client Connected")
})

server.on("readHoldingRegisters", (req, res)=>{
    console.log("read request" ,req.address, req.byteCount)
})

server.on("preWriteSingleRegister", (v)=>{
    console.log("Request to write on single register",v.address, v.value);
})

server.on("preWriteMultipleRegister", (value)=>{
    console.log("Multiple register request", value.address, value.values);
})

server1.listen(1502,()=>{
    console.log("Modbus server is running on 1502")
})