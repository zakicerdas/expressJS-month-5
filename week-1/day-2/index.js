import http from "http";
import hello from "./hello.js";
import moment from "moment";
import calender from "./calender.js";
import fs from "fs";
import greet from "./greet.js";

const flameChaserData = JSON.parse(
    fs.readFileSync("flameChaser.json", "utf-8")
);


const server = http
    .createServer((req, res) => {
        res.statusCode = 200;
        res.setHeader("Content-Type", "text/plain");
        const url = req.url;
        if (url === "/") {
            } else if (url === "/about") {
                res.write("This is about page");
            } else if (url === "/hello") {
                res.write(hello());
            } else if (url === "/time") {
                res.write(moment().calendar());
            } else if (url === "/flameChaser") {
                res.write(JSON.stringify(flameChaserData));
            } else if (url === "/calender") {
                res.write(calender());
            }else if (url === "/greet") {
                res.write(greet);
              }else if (url === "/user") {
                res.write(JSON.stringify({ name: "John Doe", age: 30 }));
              }else if (url === "/data") {
                res.write("Data deleted successfully");
            } else {
                res.write("404! Page not found");
            }
        
        res.end();
    })
    .listen(5000, () => {
        console.log("Server running at http://localhost:5000");
    });