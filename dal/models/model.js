import mongoose from 'mongoose';

const trempSchema = new mongoose.Schema({
    id: String,
    type: String,
    from: String,
    to: String,
    text: String,
    time: String,
    date: String,
    contact: String,
});

const Tremp = mongoose.model('Tremp', trempSchema);
export default Tremp;