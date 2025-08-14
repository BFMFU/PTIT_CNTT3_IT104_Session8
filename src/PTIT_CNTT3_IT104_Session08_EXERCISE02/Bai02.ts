let isGreeting:boolean=true;

function greeting<T extends boolean>(condition:T){
    if(condition){
        console.log(`Xin Chào`);
    } else{
        console.log(`Tạm biệt`);
    }
}


greeting(isGreeting);