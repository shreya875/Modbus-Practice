const net = require("net");
const modbus = require("jsmodbus");

const prompt = require("prompt-sync")();

const options = {
    host: "127.0.0.1", port: 1502
} 

const socket = new net.Socket();

const client = new modbus.client.TCP(socket);

socket.on("connect", async()=>{
    console.log("Inside connect function");
    while(true){
    let choice = prompt('Enter "r" to read and "w" to write:').trim().toLocaleLowerCase();
    if(choice == 'r'){
        let addr = parseInt(prompt("Enter Register address to read:"));
        let qty = parseInt(prompt("Enter quantity:"));

        try{
            let resp = await client.readHoldingRegisters(addr,qty);
            console.log("Response",  resp.response.body);
        }catch(err){
            console.log("Inside catch", err.log);
        }

    }else if(choice == 'w'){
        let addr1 = parseInt(prompt("Enter Register address to write:"));
        let val = parseInt(prompt("Enter value to write:"));

        try{
            let resp = await client.writeSingleRegister(addr1, val);
            console.log("Write Response", resp.response.body)
        }catch(err){
            console.log("Write failed", err.log);
        }


    }else{
        console.log("Error in choice selection");
    }
}
})


socket.on("error", (err)=>{
    console.log("Error", err);
})

socket.connect(options)

