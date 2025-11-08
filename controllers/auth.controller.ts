import mongoose from 'mongoose';
import User from '../models/user.model.ts';
import { Request, Response } from 'express';

const index = async (req: Request, res: Response, next: any) => {
    const session = await mongoose.startSession();
    session.startTransaction();
    const users = await User.find();
    res.json(users);
}

const store = async (req: Request, res: Response, next: any) => {
    const session = await mongoose.startSession();
    session.startTransaction();
    await User.insertOne({name: req.body?.name, age: req.body?.age});
    await session.commitTransaction();
    res.json({message: 'Added successfully.'});
}

export {index, store};