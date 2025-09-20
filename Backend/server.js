import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import connectDb from "./config/db.js";
import authRoute from "./router/auth-router.js";
import contactRoute from "./router/contact-router.js";
import serviceRoute from "./router/service-router.js";
import adminRoute from "./router/admin-router.js"
import errorMiddleware from "./middlewares/error-middleware.js"




//.env load karne ke liye
dotenv.config();
console.log("Loaded MONGODB_URL:", process.env.MONGODB_URL);


const app=express()

//let tacke cors
// const corsOption={
//      origin:"http://localhost:5173",//5175
//      methods:"GET,POST,PUT,DELETE,PATCH,HEAD",
//      credentials:true,
// }

//....

// const corsOption = {
//    origin: ["http://localhost:5173", "http://localhost:5174", "http://localhost:5175", "http://localhost:5176"],
//   methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "HEAD"],
//  //credentials: true,
// };

// app.use(cors(corsOption));




const corsOption = {
  origin: (origin, callback) => {
    if (!origin || origin.startsWith("http://localhost:")) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  },
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "HEAD"],
};

app.use(cors(corsOption));


//Meselware
app.use(express.urlencoded({extended:false}))

app.use(express.json())

//Routes
app.use("/api/auth",authRoute);
app.use("/api/form",contactRoute);
app.use("/api/data",serviceRoute);

//lets difine admin route
app.use("/api/admin",adminRoute)

/


//Error Middleware
app.use(errorMiddleware)
//DB connection
connectDb()

const PORT=process.env.PORT|| 5000;
//server
app.listen(PORT,()=>{
     console.log(`🚀 Server running at http://localhost:${PORT}`)
})



