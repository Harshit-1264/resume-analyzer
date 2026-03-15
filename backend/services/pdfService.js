import { promises as fs } from 'fs';
import pdfParse from 'pdf-parse';

// function to extract the text
async function extractTextFromPDF(filePath) {
    try {
        // read pdf as a buffer
        const data = await fs.readFile(filePath);
        
        // pass buffer to pdfParse
        const pdfData = await pdfParse(data);

        // return plaintext
        return pdfData.text;
    } catch (error) {
        throw new Error("Failed to extract text from PDF");
    }
}

export default extractTextFromPDF;