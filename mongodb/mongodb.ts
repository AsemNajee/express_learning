import mongoose from 'mongoose';
import { DB_URL } from '../config/env.ts';

export default async () => {
    try{
        await mongoose.connect(DB_URL || '');
        console.log('connected successfully')
    }catch(e){
        console.log('faild to connect')
    }
}