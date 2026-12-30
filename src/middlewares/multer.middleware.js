import multer from "multer";

const storage=multer.diskStorage({
    destination:function(req,file,cb){         //req is the request we get from user, multer has file, cb is callback
        cb(null,"./public/temp") 
    },
    filename: function(req,file,cb){
        
        cb(null,file.originalname)
    }
})
 
export const upload=multer({
    storage,
})




/**
 Multer is a middleware for Node.js and Express.js that is used to handle file uploads.
For example, when a user uploads an image, PDF, video, or document from a frontend application to your backend, Multer helps receive and process that file.
Normally, Express.js can handle JSON data using express.json(), but it cannot directly process file uploads sent as multipart/form-data.
 */
