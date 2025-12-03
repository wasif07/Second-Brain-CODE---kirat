import mongoose from 'mongoose';
import { tr } from 'zod/locales';
import type { required } from 'zod/mini';

//mongoose.connect("mongodb://localhost:27017/brainly")

const UserSchema = new mongoose.Schema({
    username: {type: String, unique: true},
    password: {type: String},
})

const UserModel = mongoose.model("User", UserSchema);

const ContentSchema = new mongoose.Schema({
   // type: enum: ["document","tweet","youtube","link"],
   title: String,
   link: String,
   tags: [{type: mongoose.Types.ObjectId, ref: 'Tag'}],
   userId: {type: mongoose.Types.ObjectId, ref: 'User'}
})


const ContentModel = mongoose.model("Content", ContentSchema);

export {UserModel, ContentModel};