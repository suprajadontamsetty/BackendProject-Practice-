import express from 'express'
import cors from "cors"
import cookieParser from "cookie-parser"


const app=express()

app.use(cors({
    origin:process.env.CORS_ORIGIN,  //to mention which origin we are allowing
    credentials:true  
}))

app.use(express.json({limit:"16kb"}))
app.use(express.urlencoded({extended:true, limit:"16kb"}))
app.use(express.static("public")) 
app.use(cookieParser())   //access cookies from user's browser and set them,basically CRUD operation 

//routes import
import userRouter from './routes/user.routes.js'


//routes declaration
app.use("/api/v1/users", userRouter)  //-->http://localhost:8000/api/v1/users/register

export{ app }


//app.use is used for middlewares/configure
//app.use(express.static("public")) --- Make the files inside the public folder accessible to clients through HTTP requests
// express.static("public") is built-in Express middleware that exposes the contents of your public directory so clients can access those files directly.
/**
COOKIES: Cookies are small pieces of data that a browser stores for a website. 
1. Imagine you're logging into Instagram
Suppose you open Instagram.
1. You enter your username and password.
2. Instagram checks whether your credentials are correct.
3. Instagram allows you to access your account.
Now, you click on your profile.

Then you click on messages.

Then you click on settings.

Here's the problem:

HTTP is stateless. This means the server doesn't automatically remember that you logged in when you make another request.

Every request is technically independent.

So how does Instagram know that all these requests are coming from an already logged-in user?

That's where cookies come in!
A cookie helps the browser remember information associated with a website and send that information back to the server with subsequent requests.


STEP1:You login in
  Your browser sends:
      POST /login

{
  "email": "user@gmail.com",
  "password": "123456"
}



STEP2: Backend verifies your credentials, if they are correct, backend generates a JWT token.

STEP3:Backend sends a cookie to the browser
     res.cookie("token", "abc123"); Browser stores this cookie
STEP4: You make another request  :  GET /profile
     The browser automatically sends the cookie along with the request (when cookie settings permit).
       Cookie: token=abc123
STEP5: Backend identifies you. The backend reads the token and verifies it.     
     const token = req.cookies.token;
     const decoded = jwt.verify(token, process.env.JWT_SECRET);
  If valid, the backend knows which user is making the request.   
 */