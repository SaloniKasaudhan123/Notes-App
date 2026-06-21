import mongoose from 'mongoose';

const Note = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true
        },
        content: {
            type: String,
            required: true
        },
    }, {
    Timestamp: true

})

export default mongoose.model("Note",Note);