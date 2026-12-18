import express from "express"
import {register,login, refreshAscessToken, Logout} from '../controller/auth.controller.js'
import verifyToken from "../middlewares/auth.middleware.js";
import { registerAdmin } from "../controller/auth.controller.js";
const auth_router = express.Router();
// routes
auth_router.post('/register', register)
auth_router.post('/register/admin', registerAdmin)
auth_router.post('/login', login)
auth_router.post('/refresh-token', refreshAscessToken)
auth_router.post('/logout', verifyToken, Logout)


export default auth_router