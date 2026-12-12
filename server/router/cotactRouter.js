import express from "express";
import { isAuthenticated } from "../utils/auth.js";
import { Create_Contact, Delete_Contact, Fetch_Contacts } from "../controller/contactController.js";


const ContactRouter = express.Router();

ContactRouter.route("/create").post(isAuthenticated,Create_Contact);
ContactRouter.route("/contacts").get(isAuthenticated,Fetch_Contacts);
ContactRouter.route("/delete/:id").delete(isAuthenticated,Delete_Contact);

export default ContactRouter;  