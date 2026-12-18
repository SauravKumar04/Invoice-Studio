import mongoose from 'mongoose';
const company={ name:String,address:String,gstin:String,email:String,phone:String,bankName:String,accountName:String,accountNumber:String,ifsc:String,branch:String };
export default mongoose.model('User',new mongoose.Schema({name:{type:String,required:true,trim:true},email:{type:String,required:true,unique:true,lowercase:true,trim:true},password:{type:String,required:true},company:{type:company,default:{}}},{timestamps:true}));
