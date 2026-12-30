import mongoose,{Schema} from "mongoose";
import mongooseAggregatePaginate from "mongoose-aggregate-paginate-v2";



const videoSchema=new Schema(
    {
       videoFile:{
        type:String,
        required:true
       },
       thumbNail:{
          type:String,
        required:true
       },
       title:{
          type:String,
        required:true
       },
       description:{
          type:String,
        required:true
       },
       duration:{
          type:Number,
        required:true
       },

       views:{
          type:Number,
        default:0
       },

       isPublished:{
          type:Boolean,
        default:true
       },

       owner:{
          type:Schema.Types.ObjectId,
        ref:"User"
       },
    },
    {
        timestamps:true
    }
)

videoSchema.plugin(mongooseAggregatePaginate)

export const video=mongoose.model("Video", videoSchema)



//mongooseAggregatePaginate: Part of Aggregation Pipelines(means simply an array of stages)
/**
You can do some of these operations using normal Mongoose queries, but complex data transformations are where aggregation becomes extremely useful.
Aggregation means processing documents through multiple stages to filter, transform, combine, group, and calculate data.
Think of it as a data-processing pipeline.


PLUGINS: 
They are reusable pieces of functionality that we can add to our schemas without having to write that functionality by ourself everytime.
 */