import User from "../models/user-model.js";
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"


// Home Page Logic
const home = async (req, res) => {
  try {
    res.status(200).send(`
      <h1>🚀 Welcome to Umang's Website</h1>
      <p>Hi, I’m Umang — a passionate <b>Web Developer</b> and tech enthusiast.</p>
      <p>Explore my projects, learn more about my work, and feel free to connect with me!</p>
    `);
  } catch (error) {
    console.error("Home Controller Error:", error);
    res.status(500).send({ message: "Internal Server Error" });
  }
};

// Registration Logic
const register = async (req, res) => {
  try {
    const { username, email, phone, password } = req.body;

    if (!username || !email || !phone || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const userExist = await User.findOne({ email });
    if (userExist) {
      return res.status(400).json({ message: "Email already exists" });
    }

    const hash_password = await bcrypt.hash(password, 10);

    const userCreated = await User.create({
      username,
      email,
      phone,
      password: hash_password,
    });

    const { password: pwd, ...userData } = userCreated.toObject();
// json web token
    const token = jwt.sign(
      {
        userId: userCreated._id.toString(),
        email: userCreated.email,
      },
      process.env.JWT_SECRET_KEY,
      { expiresIn: "1h" }
    );

    console.log("JWT Token:", token);

    res.status(200).json({ message: "User created successfully", user: userData,token });
  } catch (error) {
    console.error("Register Error:", error);
    res.status(500).json({ message: "Internal Server Error", error: error.message });
  }
};

//login rout

const login = async (req, res) => {
  try {
    const { email, password } = req.body; 

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    const userExist = await User.findOne({ email });
    if (!userExist) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // Compare password
    const isMatch = await bcrypt.compare(password, userExist.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // Generate JWT token
    const token = jwt.sign(
      {
        userId: userExist._id.toString(),
        email: userExist.email,
        isAdmin: userExist.isAdmin,
      },
      process.env.JWT_SECRET_KEY,
      { expiresIn: "1h" }
    );

    const { password: pwd, ...userData } = userExist.toObject();

    res.status(200).json({
      message: "Login successful",
      user: userData,
      token,
    });

  } catch (error) {
    console.error("Login Error:", error);
    res.status(500).json({ message: "Internal Server Error", error: error.message });
  }
};

// to send user data User logic

const user=async(req,res)=>{
  try{
  const userData=req.user;
  console.log(userData)
 return res.status(200).json({userData})
  }catch(error){
    console.log(`error from the user ${error}`)

  }
}


// Export as default object
export default { home, register ,login,user};

