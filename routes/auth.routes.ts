import { Router } from "express";
const authrouter = Router();
import { index, store } from '../controllers/auth.controller.ts';

authrouter.get('/', index);
authrouter.post('/', store);

export default authrouter;