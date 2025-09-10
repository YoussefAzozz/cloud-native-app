
import { Router } from "express";

import * as userCrud from "./Controller/User.js";

const router = Router();



router.get("/getAllUsers",userCrud.getAllUsers);
router.post("/addUser",userCrud.addUser);
router.post("/login",userCrud.login);
router.put("/updateUser/:id",userCrud.updateUser);
router.delete("/deleteUser/:id",userCrud.deleteUser);


export default router;
