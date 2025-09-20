import User from "../models/user-model.js"
import Contact from "../models/contact-model.js"

//Get all users

const getAllUsers=async (req,res) => {
    try{
  const users=await User.find({},{password:0});
  console.log(users);
  if(!users|| users.length===0){
    return res.status(404).json({message:"No users found"});
  }
 return res.status(200).json(users)
    }catch(error){
        next(error);
    }
}

// Single user (edit)
const getUserById=async(req,res)=>{
  try{
const id=req.params.id;
const data=await User.findOne({_id:id},{password:0});
return res.status(200).json({data})
  }catch(error){
    console.log(error);
  }
}
//user Update(edit)

const updateUserById=async(req,res)=>{
try{
const id=req.params.id;
const updateUserData=req.body;

const updatedData=await User.updateOne({_id:id},
  {$set:updateUserData})
return  res.status(200).json(updatedData)
}catch(error){
  next(error);
}
}



// Delete user
const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedUser = await User.findByIdAndDelete(id);

    if (!deletedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({ message: "User deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete user" });
  }
};


//Get all contacts

const getAllContacts = async (req, res, next) => {
  try {
    const contacts = await Contact.find();
    console.log(contacts);

    if (!contacts || contacts.length === 0) {
      return res.status(404).json({ message: "No contacts found" });
    }

    return res.status(200).json(contacts);
  } catch (error) {
    next(error);
  }
};

// DELETE a contact
const deleteContact = async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id);
    if (!contact) return res.status(404).json({ message: "Contact not found" });

    await contact.deleteOne();
    res.json({ message: "Contact deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

export default {getAllUsers,deleteUser,getUserById,getAllContacts,deleteContact,updateUserById};