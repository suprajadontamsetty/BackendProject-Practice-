const asyncHandler=(requestHandler)=>{
   return (req,res,next)=>{
        Promise.resolve(requestHandler(req,res,next)).
        catch((err)=>next(err))
    }
}

export {asyncHandler}



//asyncHandler is a reusable wrapper that catches asynchronous errors and forwards them to Express's centralized error-handling middleware.


//const asyncHandler=()=>{}
//const asyncHanlder=(func)=>()=>{}
//const asyncHandler=(func)=>async()=>{}    
      
 /*   
const asyncHandler=(fn)=>async(req, res, next)=>{
    try {
        await fn(req,res,next)
        
    } catch (error) {
         res.status(error.code || 500).json({
            success:false,
            message:error.message
         })
    }
}
*/    