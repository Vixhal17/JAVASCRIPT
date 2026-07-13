function promisify(fn){
  return function(...agrs){
    return new Promise((res,rej)=>{
      fn(...args,(err,result)=>{
        if(err){
          return rej(err);
        }
        return res(result);
      });
    });
  };
};