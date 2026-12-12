import Finance from "../model/financeModel.js";

export const Fetch_Finance = async (req,res)=>{
    try {
        const finance = await Finance.findById("679656f1810647fe7f57b1c1");
        if(!finance){
            return res.status(404).json({
                success: false,
                message: 'Finance not found'
            });
        }
        res.status(200).json({
            success: true,
            message: 'Finance fetched successfully',
            finance
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
}