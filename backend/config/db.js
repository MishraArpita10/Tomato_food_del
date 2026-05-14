import mongoose from "mongoose";
 export const connectDB=async()=>{
    await mongoose.connect('mongodb+srv://arpitakumari478:arpitakumari478@cluster0.ev9ftvc.mongodb.net/food-del?appName=Cluster0')
    .then(()=>console.log("DB Connected"));
}