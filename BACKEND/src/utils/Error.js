export const errorHandler = (err, req, res, next) => {
    res.status(err.statuscode || 500).json({
        success:false,
        message: err.message || "Oops Server Error",
        errors: err.errors || []
    })
}