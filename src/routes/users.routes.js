import { Router } from "express";

import {getUsers,getUser ,activateUser,deactivateUser,deleteUser,updateUserEmail,updateUserPassword,compareUserPass} from "../controllers/users.controllers.js";


import{authToken} from "../middlewares/validateToken.js";

const router =Router();
//router.get("/profile", authToken);
router.get("/users/compPass", authToken,compareUserPass);
router.get("/users/gets", authToken,getUsers);
router.get("/users/:id", authToken,getUser);
router.put("/users/:id/activate", authToken,activateUser);
router.put("/users/:id/deactivate", authToken,deactivateUser);
router.put("/users/:id/email",authToken,updateUserEmail);
router.put("/users/password",authToken,updateUserPassword);
router.delete("/users/:id/delete", authToken,deleteUser);

export default router;