import { productService } from "../services/productService.js";
import { productValidation, IdValidation } from "../validations/productValidation.js";
import z from "zod";


export const createProduct = async (req, res) => {
    try {
        const result = productValidation.safeParse(req.body);

        if (!result.success) {
            const error = result.error.issues.map((error) => ({
                message: error.message
            }));
            return res.status(400).json({
                message: error
            });
        }
        const product = await productService.createProduct(req.body);
        return res.status(201).json({
            message: "Le produit a été enregistré avec succès !",
        });
    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};
export const getAllProducts = async (req, res) => {
    try {
        const products = await productService.getAllProducts();

        res.status(200).json({
            message: "Liste des produits ",
            products: products
        });
    } catch (error) {
        return res.status(404).json({
            message: error.message
        });
    }
};
export const getProductById = async (req, res) => {
    try {
        const id = req.params.id;
        const result = IdValidation.safeParse({ _id: id });

        if (!result.success) {
            const error = result.error.issues.map((error) => ({
                message: error.message
            }));

            return res.status(400).json({
                message: error
            });
        }

        const product = await productService.getProductById(id);
        res.status(200).json({
            message: "Produit trouvé !",
            product: product
        });
    } catch (error) {
        return res.status(400).json({
            message: error.message
        });
    }

};

export const updateProduct = async (req, res) => {
    try {
        const id = req.params.id;
        const data = req.body;
        const resultId = IdValidation.safeParse({ _id: id });

        if (!resultId.success) {
            return res.status(400).json({
                message: "L'identifiant du produit est invalide !"
            });
        }
        const result = productValidation.safeParse(data);

        if (!result.success) {
            const error = result.error.issues.map((error) => ({
                message: error.message
            }));

            return res.status(400).json({
                message: error
            });
        }

        const updateProduct = await productService.updateProduct(id, data);

        return res.status(200).json({
            message: "Le produit a été modifier !",
            produit: updateProduct
        });
    } catch (error) {
        return res.status(400).json({
            message: error.message
        });
    }
};

export const deleteProduct = async (req, res) => {
    try {
        const id = req.params.id;
        const result = IdValidation.safeParse({_id: id});
        if(!result.success) {
            return res.status(400).json({
                message: "L'identifiant est invalide !"
            });
        }

        const product = await productService.deleteProduct(id);
        res.status(200).json({
            message: "Le produit a été supprimé !"
        });
    } catch(error) {
        return res.status(404).json({
            message: error.message
        });
    }
};

export const searchProducts = async (req, res) => {
    try {
        const filters = {
            name: req.query.name,
            price: req.query.price,
            category: req.query.category
        };
        const page = Math.max(Number(req.query.page) || 1, 1);
        const limit = Math.min(Number(req.query.limit) || 10, 100);

        const products = await productService.searchProduct(filters, page, limit);

        return res.status(200).json({
            message: "Produits trouvés !",
            products
        });

    } catch (error) {
        return res.status(404).json({
            message: error.message
        });
    }
};

export const createManyProducts = async (req, res) => {
    try {
        const result = z.array(productValidation).safeParse(req.body);

        if (!result.success) {
            return res.status(400).json({
                message: result.error.issues
            });
        }

        const products = await productService.createManyProducts(result.data);

        return res.status(201).json({
            message: "Produits enregistrés avec succès !",
            products
        });

    } catch (error) {
        return res.status(400).json({
            message: error.message
        });
    }
};