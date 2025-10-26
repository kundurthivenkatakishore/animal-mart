const saveOTP = async (phone, countryCode, otp, connection) => {
  try {
    const query = `
      INSERT INTO otp_store (
        phone,
        countryCode,
        otp,
        createdAt,
        status
      ) VALUES (?, ?, ?, NOW(), 'unused')
      ON DUPLICATE KEY UPDATE 
        otp = ?, 
        createdAt = NOW(), 
        status = 'unused'
    `;

    const values = [phone, countryCode, otp, otp];

    const [result] = await connection.query(query, values);
    return result;
  } catch (error) {
    throw error;
  }
};

const getOtpByPhone = async (phone, countryCode, connection) => {
  try {
    const query = `SELECT * FROM otp_store WHERE phone = ? and countryCode = ?`;
    const values = [phone, countryCode];

    const [result] = await connection.query(query, values);
    return result;
  } catch (error) {
    throw error;
  }
};

const getUserByPhone = async (phone, connection) => {
  try {
    const query = `SELECT * FROM users WHERE phone = ? LIMIT 1`;
    const values = [phone];

    const [rows] = await connection.query(query, values);
    return rows.length > 0 ? rows[0] : null;
  } catch (error) {
    throw error;
  }
};

const createNewUser = async (phone, countryCode, name, connection) => {
  try {
    const query = `INSERT INTO users (phone,countryCode, name) VALUES(?,?,?)`;
    const values = [phone, countryCode, name];
    const [result] = await connection.query(query, values);
    return result;
  } catch (error) {
    throw error;
  }
};

const deleteOTP = async (phone, countryCode, connection) => {
  try {
    const query = `DELETE FROM otp_store WHERE phone = ? AND countryCode = ?`;
    const values = [phone, countryCode];
    const [result] = await connection.query(query, values);
    return result;
  } catch (error) {
    throw error;
  }
};

export default {
  saveOTP,
  getUserByPhone,
  getOtpByPhone,
  createNewUser,
  deleteOTP,
};
