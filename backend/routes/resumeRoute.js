import express from 'express';
import analyzeResumeController from '../controllers/resumeController';
import multer from "multer";

const resumeRouter = express.Router();

const storage = multer.diskStorage({
    destination: function (req, file, cb){
        cb(null, "/uploads");
    },
    filename: function (req, file, cb){
        cb(null, Date.now() + "-" + file.originalname);
    }
});

const upload = multer({ storage: storage });

resumeRouter.post("/analyze-resume", upload.single("resume"), analyzeResumeController);

export default resumeRouter;