import crud from '../dal/crud/crud.js';
import Tremp from '../dal/models/model.js';

const create = async (data) => {
    try {
        return await crud.create(Tremp, data);
    } catch (error) {
        console.error('Error creating document:', error);
        throw error;
    }
};

const getAll = async (query = {}) => {
    try {
        return await crud.getAll(Tremp, query);
    } catch (error) {
        console.error('Error reading documents:', error);
        throw error;
    }
};

const getById = async (id) => {
    try {
        return await crud.getById(Tremp, id);
    } catch (error) {
        console.error('Error getting document by ID:', error);
        throw error;
    }
};

const update = async (id, updateData) => {
    try {
        return await crud.update(Tremp, { _id: id }, updateData);
    } catch (error) {
        console.error('Error updating document:', error);
        throw error;
    }
};

const remove = async (id) => {
    try {
        return await crud.remove(Tremp, { _id: id });
    } catch (error) {
        console.error('Error deleting document:', error);
        throw error;
    }
};

export { create, getAll, getById, update, remove };