// promises mathod 
const asyncHandler = (requestHandler) => {
    return (req, res, next)=> {
        Promise.resolve(requestHandler(req, res, next)).catch((err)=>next(err))
    }
}


export {asyncHandler}
// try and catch method:
// const asyncHandler = (fn) => async (req, res, next) => {
//     try {
//         await fn(req,res,next)
//     } catch (error) {
//         res.status(error.code || 500).json({
//             succes: false,
//             messsage: error.message
//         })
//     }
// }