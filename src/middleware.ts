import type { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { JWT_PASSWORD } from './config.ts';

export const userMiddelware = (req: Request,res: Response,next: NextFunction)=> {
    const header = req.headers["authorization"];
        //const token = header.split(" ")[1];
        const decode = jwt.verify(header as string, JWT_PASSWORD);
        if(decode) {
            //@ts-ignore
            req.userId = decode.id;
            next()
        }else {
              res.status(500).json({
              message: "JWT sign in failed"
           })
    }
}
