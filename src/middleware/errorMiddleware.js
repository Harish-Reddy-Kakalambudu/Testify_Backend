const errorMiddleware = (err, req, res, next) => {

    console.error(err);

    const statusCode = err.statusCode || 500;

    return res.error(
        err.isOperational
            ? err.message
            : "Internal server error",
        statusCode
    );
};

export default errorMiddleware;