import mongoose,{Schema} from "mongoose"
import jwt from "jsonwebtoken";  //helps authenticate users by issuing tokens
import bcrypt from "bcrypt";    //helps to hash password before storing into DB, its a passowrd hashing lib

const userSchema=new Schema(
    {
        username:{
            type:String,
            required:true,
            unique:true,
            lowercase:true,
            trim:true,
            index:true
        },
        email:{
            type:String,
            required:true,
            unique:true,
            lowercase:true,
            trim:true,
            
        },
        fullname:{
            type:String,
            required:true,
            trim:true,
            index:true
        },
        avatar:{
            type:String, //cloudinary url 
            required:true,
            
        },
        coverImage:{
            type:String
            
        },
        watchHistory:[
            {
                type:Schema.Types.ObjectId,
                ref:"Video"
            }
        ],
        password:{
            type:String,
            required:[true,'Passowrd is required']
        },
        refreshToken:{
             type:String
        }

    },
    {
        timestamps:true
    }
)

userSchema.pre("save", async function(next){
    if(!this.isModified("password")) return next();  
    this.password=await bcrypt.hash(this.password, 10)
    next()
})   //pre hook is a middleware function, used just before the data is getting saved. Password encryption

userSchema.methods.isPasswordCorrect=async function(password){
   return await bcrypt.compare(password, this.password)
}

userSchema.methods.generateAccessToken=function(){
   return jwt.sign(             //jwt.sign() creates a JWT token. It takes some data(payload), a secret key and optionally some configuration, then creates digitally signed token.
        {
            _id:this._id,
            email:this.email,
            username:this.username,
            fullname:this.fullname
        },
        process.env.ACCESS_TOKEN_SECRET,
        {
            expiresIn:process.env.ACCESS_TOKEN_EXPIRY   //specifies how long a JWT token remains valid after it is generated
        }
    )
}
userSchema.methods.generateRefreshToken=function(){
     return jwt.sign(
        {
            _id:this.__id,
           
        },
        process.env.REFRESH_TOKEN_SECRET,
        {
            expiresIn:process.env.ACCESS_TOKEN_EXPIRY
        }
    )
}


export const User=mongoose.model("User", userSchema)   //this User can directly contact DB, because designed through mongoose


/**
 JWT is a bearer token, means like a key. Whoever has it can have access to data
 */