const { body, validationResult } = require("express-validator");
const ApiError = require("../utils/ApiError");

/**
 * @description Middleware to handle validation errors
 */
const validate = (req, res, next) => {
    const errors = validationResult(req);
    if (errors.isEmpty()) {
        return next();
    }
    const extractedErrors = [];
    errors.array().map((err) => extractedErrors.push({ [err.path]: err.msg }));

    throw new ApiError(422, "Validation failed", extractedErrors);
};

/**
 * @description Validation rules for registration
 */
const registerValidationRules = () => {
    return [
        body("fullName").trim().notEmpty().withMessage("Full name is required"),
        body("email").isEmail().withMessage("Must be a valid email address"),
        body("password")
            .isLength({ min: 6 })
            .withMessage("Password must be at least 6 characters long"),
        body("role").isIn(["STUDENT", "RECRUITER"]).withMessage("Invalid role"),
    ];
};

/**
 * @description Validation rules for login
 */
const loginValidationRules = () => {
    return [
        body("email").isEmail().withMessage("Must be a valid email address"),
        body("password").notEmpty().withMessage("Password is required"),
    ];
};

/**
 * @description Validation rules for internships
 */
const internshipValidationRules = () => {
    return [
        body("title").trim().notEmpty().withMessage("Title is required"),
        body("description").notEmpty().withMessage("Description is required"),
        body("skillsRequired").notEmpty().withMessage("Skills are required"),
        body("location").notEmpty().withMessage("Location is required"),
        body("stipend").notEmpty().withMessage("Stipend is required"),
        body("duration").notEmpty().withMessage("Duration is required"),
    ];
};

module.exports = {
    registerValidationRules,
    loginValidationRules,
    internshipValidationRules,
    validate,
};
