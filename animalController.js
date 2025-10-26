import { check, matchedData, validationResult } from "express-validator";
import animalService from "../services/animalService.js";

const createAnimal = async (req, res, next) => {
  try {
    let validations = [
      check("type")
        .notEmpty()
        .withMessage("Animal type is required")
        .isString()
        .withMessage("Animal type must be a string"),
      check("gender")
        .notEmpty()
        .withMessage("gender is required")
        .isString()
        .withMessage("gender must be a string"),
      check("age_years")
        .notEmpty()
        .withMessage("Age in years is required")
        .isInt({ min: 0 })
        .withMessage("Age must be a non-negative integer"),
      check("age_months")
        .notEmpty()
        .withMessage("Age in months is required")
        .isInt({ min: 0 })
        .withMessage("Age must be a non-negative integer"),
      check("images")
        .notEmpty()
        .withMessage("At least one image URL is required")
        .isArray({ min: 1 })
        .withMessage("Images must be an array with at least one URL"),
      check("name")
        .notEmpty()
        .withMessage("Animal name is required")
        .isString()
        .withMessage("Animal name must be a string"),
      check("breed")
        .notEmpty()
        .withMessage("Breed is required")
        .isString()
        .withMessage("Breed must be a string"),
      check("price")
        .notEmpty()
        .withMessage("Price is required")
        .isFloat({ min: 0 })
        .withMessage("Price must be a non-negative number"),
      check("is_pregnant")
        .notEmpty()
        .withMessage("is_pregnant is required")
        .isBoolean()
        .withMessage("is_pregnant must be a boolean"),
      check("has_calf")
        .notEmpty()
        .withMessage("has_calf is required")
        .isBoolean()
        .withMessage("has_calf must be a boolean"),
      check("number_of_deliveries")
        .notEmpty()
        .withMessage("number_of_deliveries is required")
        .isInt({ min: 0 })
        .withMessage("number_of_deliveries must be a non-negative integer"),
      check("milk_quantity")
        .notEmpty()
        .withMessage("milk_quantity is required")
        .isFloat({ min: 0 })
        .withMessage("milk_quantity must be a non-negative number"),
      check("country")
        .notEmpty()
        .withMessage("Country is required")
        .isString()
        .withMessage("Country must be a string"),
      check("state")
        .notEmpty()
        .withMessage("State is required")
        .isString()
        .withMessage("State must be a string"),
      check("district")
        .notEmpty()
        .withMessage("District is required")
        .isString()
        .withMessage("District must be a string"),
      check("city")
        .notEmpty()
        .withMessage("City is required")
        .isString()
        .withMessage("City must be a string"),
      check("village")
        .notEmpty()
        .withMessage("Village is required")
        .isString()
        .withMessage("Village must be a string"),
      check("food_types")
        .optional()
        .isArray()
        .withMessage("food_types must be an array"),
      check("water_types")
        .optional()
        .isArray()
        .withMessage("water_types must be an array"),
      check("description")
        .optional()
        .isString()
        .withMessage("Description must be a string"),
    ];

    if (req.body.is_pregnant) {
      validations.push(
        check("pregnant_month")
          .notEmpty()
          .withMessage("pregnant_month is required")
          .isInt({ min: 0 })
          .withMessage("pregnant_month must be a non-negative integer")
      );
    }

    if (req.body.has_calf) {
      validations.push(
        check("calf_age_value")
          .notEmpty()
          .withMessage("calf_age_value is required")
          .isInt({ min: 0 })
          .withMessage("calf_age_value must be a non-negative integer"),
        check("calf_age_unit")
          .notEmpty()
          .withMessage("calf_age_unit is required")
          .isString()
          .withMessage("calf_age_unit must be a string"),
        check("calf_gender")
          .notEmpty()
          .withMessage("calf_gender is required")
          .isString()
          .withMessage("calf_gender must be a string")
      );
    }

    await Promise.all(validations.map((validation) => validation.run(req)));

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    const animalData = matchedData(req);
    const message = await animalService.createAnimal(animalData);
    return res.status(200).json({ success: true, data: message });
  } catch (error) {
    return res.status(400).json({ success: false, error: error.message });
  }
};

const getAnimals = async (req, res, next) => {
  try {
    const validations = [
      check("gender")
        .optional()
        .isString()
        .withMessage("gender must be a string"),
      check("age_years")
        .optional()
        .isInt({ min: 0 })
        .withMessage("age_years must be a non-negative integer"),
      check("age_months")
        .optional()
        .isInt({ min: 0 })
        .withMessage("age_months must be a non-negative integer"),
      check("min_price")
        .optional()
        .isFloat({ min: 0 })
        .withMessage("min_price must be a non-negative number"),
      check("is_pregnant")
        .optional()
        .isBoolean()
        .withMessage("is_pregnant must be a boolean"),
      check("has_calf")
        .optional()
        .isBoolean()
        .withMessage("has_calf must be a boolean"),
      check("calf_gender")
        .optional()
        .isString()
        .withMessage("calf_gender must be a string"),
      check("min_milk_quantity")
        .optional()
        .isFloat({ min: 0 })
        .withMessage("min_milk_quantity must be a non-negative number"),
      check("max_milk_quantity")
        .optional()
        .isFloat({ min: 0 })
        .withMessage("max_milk_quantity must be a non-negative number"),
      check("max_price")
        .optional()
        .isFloat({ min: 0 })
        .withMessage("max_price must be a non-negative number"),
      check("country")
        .optional()
        .isString()
        .withMessage("Country must be a string"),
      check("state")
        .optional()
        .isString()
        .withMessage("State must be a string"),
      check("district")
        .optional()
        .isString()
        .withMessage("District must be a string"),
      check("city").optional().isString().withMessage("City must be a string"),
      check("village")
        .optional()
        .isString()
        .withMessage("Village must be a string"),
    ];

    await Promise.all(validations.map((validation) => validation.run(req)));

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }
    const filters = matchedData(req);
    const message = await animalService.getAnimals(filters);
    return res.status(200).json({ success: true, data: message });
  } catch (error) {
    return res.status(400).json({ success: false, error: error.message });
  }
};

const getAnimalById = async (req, res, next) => {
  try {
    const validations = [
      check("id")
        .notEmpty()
        .withMessage("Animal ID is required")
        .isInt()
        .withMessage("Animal ID must be a number"),
    ];

    await Promise.all(validations.map((validation) => validation.run(req)));

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { id } = matchedData(req);
    const message = await animalService.getAnimalById(id);
    return res.status(200).json({ success: true, data: message });
  } catch (error) {
    return res.status(400).json({ success: false, error: error.message });
  }
};

export default {
  createAnimal,
  getAnimalById,
  getAnimals,
};
