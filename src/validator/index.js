import { body } from "express-validator";

export const validateUser = () => {
  return [
    body("name")
      .notEmpty()
      .withMessage("Name is required")
      .isLength({ max: 20, min: 3 })
      .withMessage("Name must be between 3 and 20 characters."),
    body("age").isNumeric().withMessage("Age should be numeric"),
    body("contact").isNumeric().withMessage("Contact should be numeric"),
    body("email")
      .notEmpty()
      .withMessage("Email is required.")
      .bail()
      .isEmail()
      .withMessage("Invalid email format")
      .bail()
      .isLength({ min: 10, max: 255 })
      .withMessage("Email must be between 10 and 255 characters."),
  ];
};
