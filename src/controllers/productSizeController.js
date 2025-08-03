const ProductSize = require('../models/productSizeModel')
const ProductSale = require('../models/productSaleModel')

const getProductSizesByProductId = async(req,res) => {
    try{
        const productSizes = await ProductSize.getProductSizesByProductId(req.params.product_id)
        const sale = await ProductSale.getProductSale();
        const priceSales = productSizes.map(productSize => {
            const salePrice = productSize.price * (1 + sale?.sale / 100);
            return {
                ...productSize,
                price_sales: parseFloat(salePrice.toFixed(0))
            }
        })
        res.json(priceSales)
    }catch(err){
        console.error('Lỗi khi lấy kích thước sản phẩm:',err)
        res.status(500).json({message: 'Lỗi server'})
    }
}

const addProductSize = async(req,res) => {
    try{
        const {product_id, size} = req.body
        const productSizeId = await ProductSize.addProductSize(product_id, size)
        res.status(201).json({message: 'Thêm kích thước sản phẩm thành công', productSizeId})
    }catch(err){
        console.error('Lỗi khi thêm kích thước sản phẩm:',err)
        res.status(500).json({message: 'Lỗi server'})
    }
}

const updateProductSize = async(req,res) => {
    try{
        const {product_id, size} = req.body
        const affectedRows = await ProductSize.updateProductSize(req.params.id, product_id, size)
        if(affectedRows === 0) return res.status(404).json({message: 'Không tìm thấy kích thước sản phẩm'})
        res.json({message: 'Cập nhật kích thước sản phẩm thành công'})
    }catch(err){
        console.error('Lỗi khi cập nhật kích thước sản phẩm:',err)
        res.status(500).json({message: 'Lỗi server'})
    }
}

const deleteProductSize = async(req,res) => {
    try{
        const affectedRows = await ProductSize.deleteProductSize(req.params.id)
        if(affectedRows === 0) return res.status(404).json({message: 'Không tìm thấy kích thước sản phẩm'})
        res.json({message: 'Xóa kích thước sản phẩm thành công'})
    }catch(err){
        console.error('Lỗi khi xóa kích thước sản phẩm:',err)
        res.status(500).json({message: 'Lỗi server'})
    }
}

module.exports = {
    getProductSizesByProductId,
    addProductSize,
    updateProductSize,
    deleteProductSize
}