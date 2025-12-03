import express from 'express';
import jwt from 'jsonwebtoken';
import {UserModel, ContentModel} from './db.ts';
import mongoose from 'mongoose';
import { JWT_PASSWORD } from './config.ts';
import { userMiddelware } from './middleware.ts';

const app = express();
app.use(express.json());

app.post('/api/v1/signup', async (req,res)=> {

    const username = req.body.username;
    const password = req.body.password;
try {
    await UserModel.create({
        username: username,
        password: password
    })
    res.json({
        message: "User signed up"
    })
}catch (error) {
    res.status(411).json({
        message: "user already exists",
        error: error
    })
}
})
app.post('/api/v1/signin', async (req,res)=> {
    const username = req.body.username;
    const password = req.body.password;
    const existingUser = await UserModel.findOne({ username: username, password: password });
    if(existingUser) {
        const token = jwt.sign({
            id: existingUser._id
        }, JWT_PASSWORD)

        res.json({
            message: "User signed in",
            token: token
        });
    } else {
        res.status(403).json({
            message: "Invalid credentials"
        });
    }
})

app.post('/api/v1/content', userMiddelware, async (req,res)=> {
    const title = req.body.type;
    const link = req.body.link;
    // const title = req.body.title;
    // const tags = req.body.tags;
    try {
    await ContentModel.create({
        title,
        link,
        //@ts-ignore
        userId: req.userId,
        tags: []
    })
    res.json({
        message: "Content created successfully"
    })
} catch (error) {
    console.log("Error in content creation -", error)
}
})

app.get('/api/v1/content', userMiddelware, async (req,res)=> {
    //@ts-ignore
    const userId = req.userId;
    const content = await ContentModel.find({})
    // const content = await ContentModel.find({
    //     userId: userId
    // }).populate("userId", "username")
    res.json({
        content
    })

})

app.delete('/api/v1/content', async(req,res)=> {
    const contentId = req.body.contentId;
    await ContentModel.deleteMany({
        contentId,
        //@ts-ignore
        userId: req.userId
    })
    res.json({
        message: "Content deleted successfully"
    })
})

app.post('/api/v1/brain/share', (req,res)=> {

})

app.get('/api/v1/brain/:shareLink', (req,res)=> {
    
})

async function main() {
    try {
        await mongoose.connect("mongodb://localhost:27017/brainly");
        console.log("Connected to Brainly Server DB...");
        app.listen(3000, ()=> console.log("Server is listening on PORT 3000..."))
    } catch (error) {
        console.log("Error in connection -", error)
    } 
}
main();

