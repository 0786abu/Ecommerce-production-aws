import Contact from "../model/Contact.js";

export const Create_Contact = async (req,res)=>{
    try {
        const {name, email, message,address,phone} = req.body;
        if(!name ||!email ||!message || !address ||!phone  ){
            return res.status(400).json({
                success: false,
                message: 'All fields are required'
            });
        }
        const contact = Contact.create({name, email, message, address, phone  });
        res.status(201).json({
            success: true,
            message: 'Contact form submitted successfully',
            contact
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

export const Fetch_Contacts = async (req,res)=>{
    try {
        const contacts = await Contact.find({});
        res.status(200).json({
            success: true,
            message: 'Contacts fetched successfully',
            contacts
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

export const Delete_Contact = async (req,res)=>{
    try {
        const contact = await Contact.findByIdAndDelete(req.params.id);
        if(!contact){
            return res.status(404).json({
                success: false,
                message: 'Contact not found'
            });
        }
        res.status(200).json({
            success: true,
            message: 'Contact deleted successfully',
            contact
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
}