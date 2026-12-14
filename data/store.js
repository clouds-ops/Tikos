const fs = require('fs');
const path = require('path');


const dbPath =  path.join(__dirname,'..','db.json');
const originalData = JSON.parse(fs.readFileSync(dbPath, 'utf-8'));



let db = JSON.parse(JSON.stringify(originalData));

function getNextId(collection){
    if(collection.length===0){
         return 1;  
    }
    const maxId = Math.max(
        ...collection.map(item => item.id));

    return maxId + 1;
}

module.exports = {
    getDb: () => db,
    resetDb: () => {
        db = JSON.parse(JSON.stringify(originalData));},
        getNextId
};

