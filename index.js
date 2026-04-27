const { readTasks } = require('./tasks');
const [,, cmd] = procces.argv;

if(!cmd){
    console.log('TaskMaster CLI - usa: node index.js <comando>');
}