export const getTestController =(req,res) =>{
    try{
      res.status(200).send({
        success:true,
        message:"Test Controller Working"
      })
    } catch(error){
        console.log(error)
    }
}