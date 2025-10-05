
// controllers/contactController.js
import Contact from "../models/Contact.js";

// Envoyer un contact
export const sendMessage = async (req, res) => {
  try {
    const { contactName, contactEmail, contactSujet, contactMessage } = req.body;
    const newContact = new Contact({ contactName, contactEmail, contactSujet, contactMessage });
    await newContact.save();
    res.status(201).json({ success: true, contact: newContact });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Récupérer tous les messages (admin)
export const getMessages = async (req, res) => {
  try {
    const messages = await Contact.find().sort({ createdAt: -1 });
    res.status(200).json(messages);
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};






