import { model, models, Schema } from "mongoose";

const postSchema = new Schema({
    title: {
        type:String,
        required:true,
    },
    info:{
        type: String,
    },
    image:{
        type:String,
        required:true
    },
    image_id:{
        type:String,
        required:true
    },
    status:{
        type:String,
        enum:["public","private"],
        default:"public"
    },
    slug:{
        type:String,
        unique:true
    }
},{timestamps:true})
export default models?.Post || model("Post",postSchema)