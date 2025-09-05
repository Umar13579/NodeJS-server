/*
Umar Saeed
04/21/2024
IT 207 DL2
Assignment 3

This js file will implement the CRUD operations for reserves. This can add rows, delete rows and display all the rows. Updating is not included because all of the columns are
primary keys.
*/

//Function to add rows to reserves table
exports.add = function (db, table, obj, cb) {

    //checks if keys in the query are blank
    if(obj.B_Id !== undefined && obj.S_Id !== undefined && obj.Day !== undefined){

        //check if boat exists
        sql = `SELECT * FROM Sailing_Adventures.BOATS WHERE B_Id = ${obj.B_Id}`;
            db.query(sql, (err, results) => {
                if (err) {
                    cb(err.message);
                } else if (results && results.length === 0){
                    cb('Boat not found');
                } else {
                    //check if sailor exists
                    sql = `SELECT * FROM Sailing_Adventures.SAILORS WHERE S_Id = ${obj.S_Id}`;
                    db.query(sql, (err, results) => {
                        if (err) {
                            cb(err.message);
                        } else if (results && results.length === 0){
                            cb('SAILOR not found');
                        } else {
                            //add row if both sailor and boat exist
                            sql = `INSERT INTO Sailing_Adventures.${table}`;
                            let values = [];
                            sql += '(S_Id, B_Id, Day) VALUES(?,?,?)';
                            values = [obj.S_Id, obj.B_Id, obj.Day];

                            db.query(sql, values, (err, results) => {
                                if (err){ 
                                    cb(err.message);
                                }
                                console.log(results);
                                cb('Successfully added')
                            })
                        }
                    })
                }
                })


        
    }
    else{
        cb('enter values to add to the table')
    }
}

//delete row from table using primary key
exports.delete = function (db, table, obj, cb) {
    
    //checks if keys in the query are blank
    if(obj.B_Id !== undefined && obj.S_Id !== undefined && obj.Day !== undefined){
    
        sql = `DELETE FROM Sailing_Adventures.${table} WHERE `;
        let values = [];
        sql += `${table}.B_Id = ${obj.B_Id} and S_Id = ${obj.S_Id} and Day = '${obj.Day}'`;
    
        db.query(sql, values, (err, results) => {
            if (err) {
                cb(err.message);
            }
            console.log(results);
            cb('Successfully deleted')
        })
    }
    else{
        cb('enter S_Id, B_Id and Day to delete row from the table')
    }

}

//display all the rows in the table
exports.display = function (db, table, cb) {
    let sql = `SELECT * FROM Sailing_Adventures.${table} LEFT JOIN Sailing_Adventures.SAILORS ON ${table}.S_ID = SAILORS.S_ID LEFT JOIN Sailing_Adventures.BOATS ON ${table}.B_ID = BOATS.B_ID`;
    db.query(sql, (err, results) => {
        if (err){
            cb(err.message);
        };

        let resultsString = '';
        let dateString = '';
        for(let i = 0; i < results.length; i++){
        dateString = results[i].Day.toString().slice(0,15);
        resultsString += JSON.stringify(`${results[i].S_Id} ${results[i].S_name} ${results[i].B_Id} ${results[i].B_name} ${dateString}`) + `\n`;
        }
        //console.log(results);
        cb(resultsString);
    })

}
