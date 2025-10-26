import getDbPool from "../config/database/dbService.js";
import generateOtp from "../utils/generateOTP.js";
import userModel from "../models/userModel.js";
import environmentVariables from "../config/environment/env.js";
import jwt from "jsonwebtoken";

async function sendOTP(phoneNumber, countryCode, connection) {
  let connectionInParams = !!connection;
  if (!connectionInParams) {
    var dbPool = await getDbPool();
    connection = await dbPool.getConnection();
  }
  try {
    const otp = await generateOtp();
    console.log(otp, "otp");

    const res = await userModel.saveOTP(
      phoneNumber,
      countryCode,
      otp,
      connection
    );

    if (res.affectedRows > 0) {
      return "OTP Sent Successfully";
    } else {
      return "Failed to send OTP";
    }
  } catch (error) {
    if (!connectionInParams) {
      await connection.rollback();
    }
    throw error;
  } finally {
    if (!connectionInParams) {
      dbPool.releaseConnection(connection);
    }
  }
}

async function verifyOTP(phoneNumber, countryCode, otp, connection) {
  let connectionInParams = !!connection;
  if (!connectionInParams) {
    var dbPool = await getDbPool();
    connection = await dbPool.getConnection();
  }

  try {
    // 1. Fetch OTP
    const otpRecord = await userModel.getOtpByPhone(
      phoneNumber,
      countryCode,
      connection
    );

    if (!otpRecord || otpRecord.length === 0) {
      return { success: false, message: "No OTP found or OTP expired" };
    }

    const { otp: storedOtp } = otpRecord[0];

    // 2. Validate OTP
    if (storedOtp !== otp) {
      return { success: false, message: "Invalid OTP" };
    }

    const otpDelete = await userModel.deleteOTP(
      phoneNumber,
      countryCode,
      connection
    );
    console.log(otpDelete);

    // 3. OTP is valid → check if user exists
    const user = await userModel.getUserByPhone(phoneNumber, connection);
    console.log(user, "user");

    if (!user) {
      return {
        success: true,
        message: "New user, please provide name",
        isNewUser: true,
      };
    } else {
      const payload = {
        phoneNumber,
        name: user.name,
      };
      const { ACCESS_TOKEN_EXPIRATION, REFRESH_TOKEN_EXPIRATION, JWT_SECRET } =
        environmentVariables();

      console.log(
        ACCESS_TOKEN_EXPIRATION,
        REFRESH_TOKEN_EXPIRATION,
        "ExpiredIn"
      );

      // Generate an access token
      const accessToken = jwt.sign(payload, JWT_SECRET, {
        expiresIn: ACCESS_TOKEN_EXPIRATION,
        algorithm: "HS256",
      });

      // Generate a refresh token
      const refreshToken = jwt.sign(payload, JWT_SECRET, {
        expiresIn: REFRESH_TOKEN_EXPIRATION,
        algorithm: "HS256",
      });

      return {
        success: true,
        message: "OTP verified successfully",
        isNewUser: false,
        token: accessToken,
        refreshToken: refreshToken,
      };
    }
  } catch (error) {
    if (!connectionInParams) {
      await connection.rollback();
    }
    throw error;
  } finally {
    if (!connectionInParams) {
      dbPool.releaseConnection(connection);
    }
  }
}

async function registerUser(phone, countryCode, name, connection) {
  let connectionInParams = !!connection;
  if (!connectionInParams) {
    var dbPool = await getDbPool();
    connection = await dbPool.getConnection();
  }
  try {
    const user = await userModel.getUserByPhone(phone, connection);
    if (user) {
      return {
        success: false,
        message: "User already registered",
      };
    }
    const createUser = await userModel.createNewUser(
      phone,
      countryCode,
      name,
      connection
    );
    const payload = {
      phone,
      name,
    };
    console.log(createUser);

    if (createUser?.affectedRows > 0) {
      const { ACCESS_TOKEN_EXPIRATION, REFRESH_TOKEN_EXPIRATION, JWT_SECRET } =
        environmentVariables();
      // Generate an access token
      const accessToken = jwt.sign(payload, JWT_SECRET, {
        expiresIn: ACCESS_TOKEN_EXPIRATION,
        algorithm: "HS256",
      });

      // Generate a refresh token
      const refreshToken = jwt.sign(payload, JWT_SECRET, {
        expiresIn: REFRESH_TOKEN_EXPIRATION,
        algorithm: "HS256",
      });
      return {
        success: true,
        message: "User created successfully",
        token: accessToken,
        refreshToken: refreshToken,
      };
    } else {
      return {
        success: false,
        message: "Failed to create user",
      };
    }
  } catch (error) {
    if (!connectionInParams) {
      await connection.rollback();
    }
    throw error;
  } finally {
    if (!connectionInParams) {
      dbPool.releaseConnection(connection);
    }
  }
}

export default { sendOTP, verifyOTP, registerUser };
