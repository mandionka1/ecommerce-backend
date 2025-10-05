// models/Contact.js
import mongoose from 'mongoose';

const contactSchema = new mongoose.Schema({
  contactName: { 
    type: String, 
    required: true 
  },
  contactEmail: { 
    type: String, 
    required: true 
  },
  contactSujet : {
    type : String,
    required : true
  },
  contactMessage: { 
    type: String, 
    required: true 
  }
}, { timestamps: true });

export default mongoose.model('Contact', contactSchema);
