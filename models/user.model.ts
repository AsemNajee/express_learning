import mongoose, { Schema } from "mongoose";

interface IUser extends Document {
    name: string,
    slug: string,
}

const User = new Schema<IUser>({
    name: {
        type: String,
        required: true,
        trim: true
    },
    slug: {
        type: String,
        RegExp: '/^[A-Za-z][A-Za-z0-9_]*[A-Za-z0-9_]$/'
    }
})

export default mongoose.model('User', User);