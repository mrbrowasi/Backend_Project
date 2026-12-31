// promises mathod 
const asynnHandler = (requestHandler) => {
    (req, res, next)=> {
        Promise.resolve(requestHandler(req, res, next)).catch((err)=>next(err))
    }
}


export {asynnHandler}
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