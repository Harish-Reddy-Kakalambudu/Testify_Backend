const responseMiddleware = (req,res,next)=>{

    res.success = (statusCode=200,message,data)=>{
        const body = {
            success:true,
            statusCode,
            message
        };
        if(data){
            body.data=data;
        }
        return res.status(statusCode).json(body);
    }
    res.error = (statusCode=500,message)=>{
        return res.status(statusCode).json({
            success:false,
            message
        })
    }
    next();
}

export default responseMiddleware