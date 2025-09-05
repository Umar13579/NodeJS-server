/*
Umar Saeed
04/21/2024
IT 207 DL2
Assignment 3

This js file is the main file that will run the server and the mysql server. It will handle the different CRUD requests and use methods from other javascript files to handle the
requests.
*/


//Add dependency
const mysql = require('mysql2');
const fs = require('fs');
const sailorOperations = require('./sailorOperations.js')
const boatOperations = require('./boatOperations.js')
const reservesOperations = require('./reservesOperations.js')
const http = require('http');
const {URL} = require('url');



//check if the correct number of arguments are enbtered wqhen running to program
const requestHandler = (req, res)=>{
    
    const baseURL = "http://" + req.headers.host + "/";
    const {pathname, searchParams} = new URL(req.url, baseURL);

    let entries = searchParams.entries(); // returnsd array with key value pairs
    let query = Object.fromEntries(entries);//returns native JS object from array entries

    let method = req.method.toUpperCase();

    //create a connection object
    let db = mysql.createConnection({
        host: "localhost",
        user: "root",
        password: "Umar-It214"
    });

    //connect to the mysql server
    db.connect((err) => {
        if (err) {
            return console.log('error' + err.message);
        }
        console.log('connected to the mysql server')
    })

    //query the database 

    //database sailing adventures created
    let sql = "CREATE DATABASE IF NOT EXISTS Sailing_Adventures";
    
    db.query(sql, (err,result,fields)=>{
    if(err){
        return console.log('error ' + err.message);
    }
    console.log("database created");
    });

    //Use database
    sql = "USE Sailing_Adventures";
    
    db.query(sql, (err,result,fields)=>{
    if(err){
        return console.log('error ' + err.message);
    }
    console.log("using database");
    });

    sql = "CREATE TABLE IF NOT EXISTS BOATS(B_id INT PRIMARY KEY, B_name VARCHAR(25), B_type VARCHAR(50))";

    //boats table created
    db.query(sql, (err,result,fields)=>{
    if(err){
        return console.log('error ' + err.message);
    }
    console.log("table BOATS created");
    });

    //sailors table created
    sql = "CREATE TABLE IF NOT EXISTS SAILORS(S_id INT PRIMARY KEY, S_name VARCHAR(25), B_date DATE, Rate INT)";

    db.query(sql, (err,result,fields)=>{
    if(err){
        return console.log('error ' + err.message);
    }
    console.log("table SAILORS created");
    });

    //RESERVES table created
    sql = "CREATE TABLE IF NOT EXISTS RESERVES(S_Id int, B_Id int, Day DATE, PRIMARY KEY(S_Id, B_Id, Day), constraint foreign key(S_Id) references SAILORS(S_Id) on update cascade on delete cascade, constraint foreign key(B_Id) references BOATS(B_Id) on update cascade on delete cascade)";

    db.query(sql, (err,result,fields)=>{
    if(err){
        return console.log('error ' + err.message);
    }
    console.log("table RESERVES created");
    });

    //handle requests
    switch (method) {

        //POST 
        case 'POST':
            if(pathname === '/sailor' || pathname === '/sailor/'){
            sailorOperations.add(db, 'SAILORS', query, (results) => {
                res.end(results);
            });
            }
            
            else if(pathname === '/boat' || pathname === '/boat/'){
                boatOperations.add(db, "BOATS", query, (results) => {
                    res.end(results);
                });
            }

            else if(pathname === '/reserves' || pathname === '/reserves/'){
                reservesOperations.add(db, 'RESERVES', query, (results) => {
                    res.end(results);
                });
            }
            else{
                res.end('enter valid query');
            }

            break;
        
        //DELETE
        case 'DELETE':
            if(pathname === '/sailor' || pathname === '/sailor/'){
                sailorOperations.delete(db, 'SAILORS', query, (results) => {
                    res.end(results);
                });
                }
                
                else if(pathname === '/boat' || pathname === '/boat/'){
                    boatOperations.delete(db, "BOATS", query, (results) => {
                        res.end(results);
                    });
                }
    
                else if(pathname === '/reserves' || pathname === '/reserves/'){
                    reservesOperations.delete(db, "RESERVES", query, (results) => {
                        res.end(results);
                    });
                }
                else{
                    res.end('enter valid query');
                }

            break;
        
        //GET
        case 'GET':
            if(pathname === '/sailor' || pathname === '/sailor/'){
            sailorOperations.display(db, 'SAILORS', (results) => {
                res.end(results);
            });
            }
            
            else if(pathname === '/boat' || pathname === '/boat/'){
                boatOperations.display(db, 'BOATS', (results) => {
                    res.end(results);
                });
            }

            else if(pathname === '/reserves' || pathname === '/reserves/'){
                reservesOperations.display(db, 'RESERVES', (results) => {
                    res.end(results);
                });
            }
            else{
                res.end('enter valid query');
            }

            break;
        
        //PUT
        case 'PUT':
            if(pathname === '/sailor' || pathname === '/sailor/'){
                sailorOperations.update(db, "SAILORS", query, (results) => {
                    res.end(results);
                });
                }
                
                else if(pathname === '/boat' || pathname === '/boat/'){
                    boatOperations.update(db, "BOATS", query, (results) => {
                        res.end(results);
                    });
                }
    
                else if(pathname === '/reserves' || pathname === '/reserves/'){
                    reservesOperations.update(db, "RESERVES", query, (results) => {
                        res.end(results);
                    });
                }
                else{
                res.end('enter valid query');
                }
            
            break;
    }

    // //end connection gracefully
    // db.end((err) => {
    //     if (err) {
    //         return console.log('error' + err.message);
    //     }
    //     console.log('end connection to the mysql server')
    // })

}

//SERVER CREATED
const server = http.createServer(requestHandler);

server.listen(3000, ()=>{
    console.log('The server is running on port 3000')
})