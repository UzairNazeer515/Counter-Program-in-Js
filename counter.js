function counter(){
          let count=0;
         return function(){
          count++;
          return count;
         }
}
let val= counter();
console.log(val());
console.log(val());
console.log(val());
console.log(val());
console.log(val());