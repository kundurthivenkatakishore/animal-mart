import getDbPool from "../config/database/dbService.js";
import animalModal from "../models/animalModel.js";

async function createAnimal(animalData, connection) {
  let connectionInParams = !!connection;
  if (!connectionInParams) {
    var dbPool = await getDbPool();
    connection = await dbPool.getConnection();
  }

  try {
    const result = await animalModal.createAnimal(animalData, connection);

    if (result.affectedRows > 0) {
      return { success: true, message: "Animal created successfully" };
    } else {
      return { success: false, message: "Failed to create animal" };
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

async function getAnimals(filters, connection) {
  let connectionInParams = !!connection;
  if (!connectionInParams) {
    var dbPool = await getDbPool();
    connection = await dbPool.getConnection();
  }
  try {
    const animals = await animalModal.getAnimals(connection, filters);
    return { success: true, data: animals };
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

async function getAnimalById(animalId, connection) {
  let connectionInParams = !!connection;
  if (!connectionInParams) {
    var dbPool = await getDbPool();
    connection = await dbPool.getConnection();
  }

  try {
    const animal = await animalModal.getAnimalById(animalId, connection);
    return animal
      ? { success: true, data: animal }
      : { success: false, message: "Animal not found" };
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

export default {
  createAnimal,
  getAnimals,
  getAnimalById,
};
