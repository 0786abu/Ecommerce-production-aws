import Product from "../model/ProductModel.js";

export const CreateProduct = async(req,res)=>{
    try {
        const {title,description,category,brand,images,price,stock,colors,type,discount,featured} = req.body;
        if(!title || !description || !category || !brand || !images || !price || !stock || !colors || !type){
            return res.status(400).json({
                success:false,
                message: 'All fields are required'
            });
        }
        const product = await Product.create({title,description,category,brand,images,price,stock,colors,type,discount,featured});
        res.status(201).json({
            success: true,
            message: 'Product created successfully',
            product
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        })
    }
}

export const Fetch_Products = async (req,res)=>{
    try {
        const {category,brand,keyword,minPrice,maxPrice} = req.query;
        let query = {};
        if(category) query.category = category;
        if(brand) query.brand = brand;
        if (keyword) {
            const keywordsArray = keyword.trim().split(/\s+/); // Split the keyword into words
            query.title = {
                $all: keywordsArray.map((word) => new RegExp(word, 'i')), // Use RegExp directly
            };
        }
        if(minPrice && maxPrice) query.price = {$gte: parseFloat(minPrice), $lte: parseFloat(maxPrice)};
        const products = await Product.find(query);
        res.status(200).json({
            success: true,
            message: 'Products fetched successfully',
            count:products.length,
            products
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        })
    }
}
export const Fetch_Product = async(req, res) =>{
    try {
        const product = await Product.findById(req.params.id);
        if(!product) return res.status(404).json({
            success: false,
            message: 'Product not found'
        });
        res.status(200).json({
            success: true,
            message: 'Product fetched successfully',
            product
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        })
    }
}

export const Update_product = async(req, res) =>{
    try {
        const {title,description,category,brand,images,price,stock,colors,type,discount,featured} = req.body;
        if(!title || !description || !category || !brand || !images || !price || !stock || !colors || !type){
            return res.status(400).json({
                success: false,
                message: 'All fields are required'
            });
        }
        const product = await Product.findByIdAndUpdate(req.params.id, {title,description,category,brand,images,price,stock,colors,type,discount,featured}, {new: true});
        if(!product) return res.status(404).json({
            success: false,
            message: 'Product not found'
        });
        res.status(200).json({
            success: true,
            message: 'Product updated successfully',
            product
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        })
    }
}

export const Delete_product = async(req, res) =>{
    try {
        const product = await Product.findByIdAndDelete(req.params.id);
        if(!product) return res.status(404).json({
            success: false,
            message: 'Product not found'
        });
        res.status(200).json({
            success: true,
            message: 'Product deleted successfully',
            product
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        })
    }
}

export const Create_rating = async(req,res)=>{
    try {
        const {rating, message} = req.body;
        if(!rating ||!message){
            return res.status(400).json({
                success: false,
                message: 'All fields are required'
            });
        }
        const product = await Product.findById(req.params.id);
        if(!product) return res.status(404).json({
            success: false,
            message: 'Product not found'
        });
        const existingRating = product.reviews.find(r => r.id.toString() === req.user._id.toString());
        if(existingRating){
            existingRating.id = req.user._id;
            existingRating.rating = rating;
            existingRating.message = message;
            existingRating.profile = req.user.profile;
            existingRating.email = req.user.email;
            existingRating.name = req.user.name;

        }else{
            const Rating = {
                id: req.user._id,
                rating: rating,
                message: message,
                profile:  req.user.profile,
                email: req.user.email,
                name: req.user.name
            }
            product.reviews.push(Rating);
        }
        const numofreviews = product.reviews.length;
        const totalRating = product.reviews.reduce((acc, curr) => acc + curr.rating, 0);    
        const averagerating = (totalRating / numofreviews).toFixed(1);
        product.rating = parseFloat(averagerating);
        product.numofreview = numofreviews;
        if(product.reviews.length > 10){
            product.featured = true;
        }
        await product.save();
        res.status(200).json({
            success: true,
            message: 'Rating submitted successfully',
            product
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        })
    }
}

export const Fetch_Popular_Products = async (req,res)=>{
    try {
        const products = await Product.find({featured: true});
        res.status(200).json({
            success: true,
            message: 'Popular products fetched successfully',
            count: products.length,
            products
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        })
    }
}
export const Fetch_Discounted_Products = async (req,res)=>{
    try {
        const products = await Product.find({discount:{$gt:0}});
        res.status(200).json({
            success: true,
            message: 'Popular products fetched successfully',
            count: products.length,
            products
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        })
    }
}
