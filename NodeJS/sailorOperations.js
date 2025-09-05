/*
Umar Saeed
04/21/2024
IT 207 DL2
Assignment 3

This js file will implement the CRUD operations for sailors. This can add rows, delete rows and display all the rows. Updating is not included because all of the columns are
primary keys.
*/

//Function to add rows to reserves table
exports.add = function (db, table, obj, cb) {

    //checks if keys in the query are blank
    if(obj.S_name !== undefined && obj.B_date !== undefined && obj.Rate !== undefined){

        //get max S_Id, store it in a variable and later add 1 to get unique id
        let sql = `SELECT MAX(S_Id) FROM Sailing_Adventures.${table} INTO @sid`;

        db.query(sql, (err, results) => {
            if (err) {
            cb(err.message)
            }
        });

        //create procedure to set max id variable to 0 if no rows exist
        sql = `CREATE PROCEDURE IF NOT EXISTS SetId(INOUT sid INT) BEGIN IF sid IS NULL THEN SET sid = 0; END IF; END;`;

        db.query(sql, (err, results) => {
            if (err) {
            cb(err.message)
            }
        });

        //call procedure
        sql = `CALL SetId(@sid)`;

        db.query(sql, (err, results) => {
            if (err) {
            cb(err.message)
            }
        });

        //adding the row
        sql = `INSERT INTO Sailing_Adventures.${table}`;
        let values = [];
        sql += '(S_Id, S_name, B_date, Rate) VALUES(@sid+1,?,?,?)';
        values = [obj.S_name, obj.B_date, obj.Rate];

        db.query(sql, values, (err, results) => {
            if (err) {
            cb(err.message)
            }
            console.log(results);
            cb('Successfully added')
        })
    }
    else{
        cb('enter values to add to the table')
    }
}

//delete row from table using primary key
exports.delete = function (db, table, obj, cb) {
    
    //check if key from query is blank
    if(obj.S_Id !== undefined){
    
        sql = `DELETE FROM Sailing_Adventures.${table} WHERE `;
        let values = [];
        sql += `${table}.S_Id = ${obj.S_Id}`;
    
        db.query(sql, values, (err, results) => {
            if (err) {
            cb(err.message)
            }
            console.log(results);
            cb('Successfully deleted')
        })
    }
    else{
        cb('enter S_id to delete row from the table')
    }

}

//display all rows from the table
exports.display = function (db, table, cb) {
    let sql = `SELECT * FROM Sailing_Adventures.${table}`;
    db.query(sql, (err, results) => {
        if (err) {
            cb(err.message)
            }

        let resultsString = '';
        let dateString = '';
        for(let i = 0; i < results.length; i++){
        dateString = results[i].B_date.toString().slice(0,15);
        resultsString += JSON.stringify(`${results[i].S_id} ${results[i].S_name} ${dateString} ${results[i].Rate}`) + `\n`;
        }
        //console.log(results);
        cb(resultsString);
    })

}

//update values of a row in the table
exports.update = function (db, table, obj, cb) {
    let sql = "";
    // 'Check for the table
            //Check if the row exists
            sql = `SELECT * FROM Sailing_Adventures.${table} WHERE S_Id = ${obj.S_Id}`;
            db.query(sql, (err, results) => {
                if (err) {
                    cb(err.message);
                } else if (results && results.length === 0){
                    cb('Sailor not found');
                } else {
                    // if the row exists,
                    let keys = Object.keys(obj);
                    const name = keys.includes(`S_name`) ? obj.S_name : results[0].S_name;
                    let date = keys.includes('B_date') ? obj.B_date : results[0].B_date;
                    const rate = keys.includes('Rate') ? obj.Rate : results[0].Rate;
                    sql = `UPDATE Sailing_Adventures.${table} SET S_name = ?, B_date = ?, Rate = ? WHERE S_Id = ?`;
                    db.query(sql, [name, date, rate, obj.S_Id], (err, results) => {
                        if (err) {
            cb(err.message)
            }
                        console.log(results);
                        cb('SAILOR updated');
                    });
                }
            });
}
