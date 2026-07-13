//Iterators

//  for(const val of [1,2,3,4,5]){
//   console.log(val);
  
//  }


function makeIterator(start = 0, end = Infinity, step = 1){
  let nextStart = start;
  let iteratorCount = 0;

  return{
    next(){
      let result;
      if(iteratorCount < end){
        result = {value : nextStart, done: false}
        nextStart = nextStart + step;
        iteratorCount++;
        return result;
      }

      return { value:iteratorCount, done:true }
    },
  }
}


// const myIterator = makeIterator(10, 20, 5);
// let result = myIterator.next();

// while(!result.done){
//   console.log(result.value);
//   result = myIterator.next();
// }


function* count(){
  yield 2;
  yield 4;
  yield 6;
  yield 8;
  yield 10;
}

// const even = count()

// for(const v of even){
//   console.log(v);
// }


function* myNewIterator(st,end,step=1){
  for(let i=st;i<=end;i+=step){
    yield i;
  }
}

const one = myNewIterator(0,200,10);

for(const val of one){
  console.log(val);
}