/*
Umar Saeed
04/21/2024
IT 207 DL2
Assignment 3

This js file will implement the CRUD operations for boats. This can add rows, delete rows and display all the rows. Updating is not included because all of the columns are
primary keys.
*/

//Function to add rows to reserves table
exports.add = function (db, table, obj, cb) {

    //checks if keys in the query are blank
    if(obj.B_name !== undefined && obj.B_type !== undefined){

        //get max S_Id, store it in a variable and later add 1 to get unique id
        let sql = `SELECT MAX(B_Id) FROM Sailing_Adventures.${table} INTO @sid`;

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
        sql += '(B_Id, B_name, B_type) VALUES(@sid+1,?,?)';
        values = [obj.B_name, obj.B_type];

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
    if(obj.B_Id !== undefined){
        
        sql = `DELETE FROM Sailing_Adventures.${table} WHERE `;
        let values = [];
        sql += `${table}.B_Id = ${obj.B_Id}`;
    
        db.query(sql, values, (err, results) => {
            if (err) {
            cb(err.message)
            }
            console.log(results);
            cb('Successfully deleted')
        })
    }
    else{
        cb('enter B_id to delete row from the table')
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
        for(let i = 0; i < results.length; i++){
        resultsString += JSON.stringify(`${results[i].B_id} ${results[i].B_name} ${results[i].B_type}`) + `\n`;
        }
        //console.log(results);
        cb(resultsString);
    })

}

//update values of a row in the table
exports.update = function (db, table, obj, cb) {
    let sql = "";
    // 'Check for the table
            //1. Check if the row exists
            sql = `SELECT * FROM Sailing_Adventures.${table} WHERE B_Id = ${obj.B_Id}`;
            db.query(sql, (err, results) => {
                if (err) {
                    cb(err.message);
                } else if (results && results.length === 0){
                    cb('Boat not found');
                } else {
                    // if the row exists,
                    let keys = Object.keys(obj);
                    const name = keys.includes(`B_name`) ? obj.B_name : results[0].B_name;
                    let type = keys.includes('B_type') ? obj.B_type : results[0].B_type;
                    sql = `UPDATE Sailing_Adventures.${table} SET B_name = ?, B_type = ? WHERE B_Id = ?`;
                    db.query(sql, [name, type, obj.B_Id], (err, results) => {
                        if (err) {
                            cb(err.message);
                        }
                        console.log(results);
                        cb('BOAT updated');
                    });
                }
            });
}
