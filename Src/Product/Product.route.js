
import { Router } from "express";
import * as productController from "./Controller/Product.js"; 
const router = Router();


router.get("/getAllProducts",productController.getAllProudcts);
router.post("/addProduct",productController.addProoduct);
router.put("/updateProduct/:productId/:userId",productController.updateProduct);
router.delete("/deleteProduct/:productId/:userId",productController.deleteProduct);

export default router;