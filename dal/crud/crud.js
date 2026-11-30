import model from '../models/model.js';

const create = async (model, data) => {
  try {
    const newDocument = new model(data);
    const savedDocument = await newDocument.save();
    return savedDocument;
  } catch (error) {
    console.error('Error creating document:', error);
    throw error;
  }
};

const getAll = async (model, query) => {
  try {
    const documents = await model.find(query);
    return documents;
  } catch (error) {
    console.error('Error reading documents:', error);
    throw error;
  } 
};

const getById = async (model, id) => {
    try {
        const document = await model.findById(id);
        return document;
    }
    catch (error) {
        console.error('Error getting document by ID:', error);
        throw error;
    }
};



const update = async (model, query, updateData) => {
    try {
        const updatedDocument = await model.findOneAndUpdate(query
, updateData, { new: true });
        return updatedDocument;
    }
    catch (error) {
        console.error('Error updating document:', error);
        throw error;
    }
};

const remove = async (model, query) => {
    try {
        const deletedDocument = await model.findOneAndDelete(query);

        return deletedDocument;
    } catch (error) {
        console.error('Error deleting document:', error);
        throw error;
    }   
};

export default {
    create,
    getAll,
    getById,
    update,
    remove
};
    