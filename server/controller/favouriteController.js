import Favourite from "../model/favouriteModel.js";



export const Craete_Favourite = async (req,res)=>{
    try {
        const {title,category,brand,price,image,color,productid} = req.body;
        if(!title ||!category ||!brand ||!price ||!image){
            return res.status(400).json({
                success: false,
                message: 'All fields are required'
            });
        }
        const existingCart = await Favourite.findOne({productid: productid, createdBy: req.user._id});
        if(existingCart){
            return res.status(400).json({
                success: false,
                message: 'Product already added to Whish List'
            });
        }
        const createdBy = req.user._id;
        const favourite = await Favourite.create({title,category,brand,price,image,createdBy,productid});
        res.status(201).json({
            success: true,
            message: 'Add To whishlist Successfull',
            favourite
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

export const Get_Favourite_List = async (req,res)=>{
    try {
        const favourites = await Favourite.find({createdBy: req.user._id});
        res.status(200).json({
            success: true,
            message: 'Favourite List',
            favourites
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

export const Delete_Favourite = async (req,res)=>{
    try {
        const favourite = await Favourite.findByIdAndDelete(req.params.id);
        if(!favourite) return res.status(404).json({
            success: false,
            message: 'Favourite not found'
        });
        res.status(200).json({
            success: true,
            message: 'Favourite deleted successfully',
            favourite
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
}