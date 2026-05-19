import { Schema, model } from "mongoose";

const petSchema = new Schema({
    name: {
        type: String
    },
    species: {
        type: String
    },
    age: {
        type: Number
    },
    owner: {
        type: String
    },
    status: {
        type: String
    },
    photo: {
        type: String
    },
    public_id: {
        type: String
    }
    
}, {
    timestamps: true,
    strict: false
});

export default model("pet", petSchema);