import jwt from 'jsonwebtoken';
import { JWT_PASSWORD } from './config.js';
export const userMiddelware = (req, res, next) => {
    const header = req.headers["authorization"];
    //const token = header.split(" ")[1];
    const decode = jwt.verify(header, JWT_PASSWORD);
    if (decode) {
        //@ts-ignore
        req.userId = decode.id;
        next();
    }
    else {
        res.status(500).json({
            message: "JWT sign in failed"
        });
    }
};
//# sourceMappingURL=middleware.js.map