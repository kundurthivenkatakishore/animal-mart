import { check, matchedData, validationResult } from "express-validator";
import userService from "../services/userService.js";

const sendOTP = async (req, res, next) => {
  try {
    const validations = [
      check("phoneNumber")
        .notEmpty()
        .withMessage("Phone number is required")
        .isString()
        .withMessage("Phone number must be a string"),
      check("countryCode")
        .notEmpty()
        .withMessage("Country code is required")
        .isString()
        .withMessage("Country code must be a string"),
    ];

    await Promise.all(validations.map((validation) => validation.run(req)));

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { phoneNumber, countryCode } = matchedData(req);
    const message = await userService.sendOTP(phoneNumber, countryCode); // ✅ FIXED

    return res.status(200).json({ success: true, data: message });
  } catch (error) {
    return res.status(400).json({ success: false, error: error.message });
  }
};

const verifyOTP = async (req, res, next) => {
  try {
    const validations = [
      check("phoneNumber")
        .notEmpty()
        .withMessage("Phone number is required")
        .isString()
        .withMessage("Phone number must be a string"),
      check("countryCode")
        .notEmpty()
        .withMessage("Country code is required")
        .isString()
        .withMessage("Country code must be a string"),
      check("otp")
        .notEmpty()
        .withMessage("OTP is required")
        .isString()
        .withMessage("OTP should be a string"),
    ];

    await Promise.all(validations.map((validation) => validation.run(req)));

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { phoneNumber, countryCode, otp } = matchedData(req);
    const response = await userService.verifyOTP(phoneNumber, countryCode, otp);

    if (response.success) {
      return res.status(200).json(response);
    } else {
      return res.status(400).json(response);
    }
  } catch (error) {
    console.log(error);

    return res.status(400).json({ success: false, error: error.message });
  }
};

const regesterUser = async (req, res, next) => {
  try {
    const validations = [
      check("phoneNumber")
        .notEmpty()
        .withMessage("Phone number is required")
        .isString()
        .withMessage("Phone number must be a string"),
      check("countryCode")
        .notEmpty()
        .withMessage("Country code is required")
        .isString()
        .withMessage("Country code must be a string"),
      check("name")
        .notEmpty()
        .withMessage("name is required")
        .isString()
        .withMessage("name should be a string"),
    ];

    await Promise.all(validations.map((validation) => validation.run(req)));

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { phoneNumber, countryCode, name } = matchedData(req);
    const response = await userService.registerUser(
      phoneNumber,
      countryCode,
      name
    );

    if (response.success) {
      return res.status(200).json(response);
    } else {
      return res.status(400).json(response);
    }
  } catch (error) {
    console.log(error);

    return res.status(400).json({ success: false, error: error.message });
  }
};

export default { sendOTP, verifyOTP, regesterUser };
