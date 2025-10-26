const createAnimal = async (animalData, connection) => {
  const {
    type,
    gender,
    age_years,
    age_months,
    images,
    name,
    breed,
    price,
    is_pregnant,
    pregnant_month,
    has_calf,
    calf_age_value,
    calf_age_unit,
    calf_gender,
    number_of_deliveries,
    milk_quantity,
    country,
    state,
    district,
    city,
    village,
    food_types,
    water_types,
    description,
    connection,
  } = animalData;
  try {
    const newAnimal = await connection.query(
      `INSERT INTO animals 
      (type, 
      gender, 
      age_years, 
      age_months, 
      images, 
      name, 
      breed, 
      price,
      is_pregnant, 
      pregnant_month, 
      has_calf, 
      calf_age_value, 
      calf_age_unit, 
      calf_gender, 
      number_of_deliveries, 
      milk_quantity, 
      country,
      state,
      district,
      city,
      village, 
      food_types, 
      water_types, 
      description) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        type,
        gender,
        age_years,
        age_months,
        JSON.stringify(images),
        name,
        breed,
        price,
        is_pregnant,
        pregnant_month,
        has_calf,
        calf_age_value,
        calf_age_unit,
        calf_gender,
        number_of_deliveries,
        milk_quantity,
        country,
        state,
        district,
        city,
        village,
        food_types,
        water_types,
        description,
      ]
    );
    return newAnimal;
  } catch (error) {
    throw error;
  }
};

// Apply age_years, age_months, breed, price, is_pregnant, pregnant_month, has_calf, calf_gender, milk_quantity, country, state, district, city, village filters
const getAnimals = async (connection, filters) => {
  try {
    const {
      gender,
      age_years,
      age_months,
      breed,
      min_price,
      max_price,
      is_pregnant,
      pregnant_month,
      has_calf,
      calf_gender,
      min_milk_quantity,
      max_milk_quantity,
      country,
      state,
      district,
      city,
      village,
    } = filters;
    let query = `SELECT * FROM animals WHERE 1=1`;
    const queryParams = [];

    if (gender) {
      query += ` AND gender = ?`;
      queryParams.push(gender);
    }
    if (age_years !== undefined && age_months !== undefined) {
      query += ` AND age_years = ? AND age_months = ?`;
      queryParams.push(age_years, age_months);
    }
    if (breed) {
      query += ` AND breed = ?`;
      queryParams.push(breed);
    }
    if (min_price !== undefined) {
      query += ` AND price >= ?`;
      queryParams.push(min_price);
    }
    if (max_price !== undefined) {
      query += ` AND price <= ?`;
      queryParams.push(max_price);
    }
    if (is_pregnant !== undefined) {
      query += ` AND is_pregnant = ?`;
      queryParams.push(is_pregnant);
    }
    if (pregnant_month !== undefined) {
      query += ` AND pregnant_month = ?`;
      queryParams.push(pregnant_month);
    }
    if (has_calf !== undefined) {
      query += ` AND has_calf = ?`;
      queryParams.push(has_calf);
    }
    if (calf_gender) {
      query += ` AND calf_gender = ?`;
      queryParams.push(calf_gender);
    }
    if (min_milk_quantity !== undefined) {
      query += ` AND milk_quantity >= ?`;
      queryParams.push(min_milk_quantity);
    }
    if (max_milk_quantity !== undefined) {
      query += ` AND milk_quantity <= ?`;
      queryParams.push(max_milk_quantity);
    }
    if (country) {
      query += ` AND country = ?`;
      queryParams.push(country);
    }
    if (state) {
      query += ` AND state = ?`;
      queryParams.push(state);
    }
    if (district) {
      query += ` AND district = ?`;
      queryParams.push(district);
    }
    if (city) {
      query += ` AND city = ?`;
      queryParams.push(city);
    }
    if (village) {
      query += ` AND village = ?`;
      queryParams.push(village);
    }

    const [rows] = await connection.query(query, queryParams);
    return rows;
  } catch (error) {
    throw error;
  }
};

const getAnimalById = async (animalId, connection) => {
  try {
    const [rows] = await connection.query(
      `SELECT * FROM animals WHERE id = ? LIMIT 1`,
      [animalId]
    );
    return rows.length > 0 ? rows[0] : null;
  } catch (error) {
    throw error;
  }
};

export default {
  createAnimal,
  getAnimals,
  getAnimalById,
};
