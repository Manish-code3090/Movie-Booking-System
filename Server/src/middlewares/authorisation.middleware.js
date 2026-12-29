import apiError from "../util/error.util.js";
const authorize = (...roles) => {
    return (req, res, next) => {
       // console.log("User role:", req.user.role); // Log the user's role for debugging
        if (!roles.includes(req.user.role)) {
            return next(new apiError("You are not authorized to access this route", 403));
        }

        next();
    };
};

export default authorize;