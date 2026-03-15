import extractTextFromPDF from "../services/pdfService";
import analyzeResumeWithGemini from "../services/geminiService";

async function analyzeResumeController(req, res) {
    try {
        if(!req.file){
            return res.status(400).json({
                message: "Failed to analyze resume"
            })
        }

        const filePath = re.file.path;
        const resumeText = await extractTextFromPDF(filePath);
        const result = await analyzeResumeWithGemini(resumeText);

        return res.json({
            success:true,
            data: result
        });
    } catch (error) {
        return res.status(500).json({
            message: "Failed to analyze resume"
        });
    }
    
}

export default analyzeResumeController;