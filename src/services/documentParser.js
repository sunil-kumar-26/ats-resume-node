import { PDFParse } from "pdf-parse";
import mammoth from "mammoth";

const parseDocument = async (buffer, mimetype) => {
  if (!Buffer.isBuffer(buffer)) {
    throw new Error("Invalid file buffer");
  }

  // PDF
  if (mimetype === "application/pdf") {
    const parser = new PDFParse({ data: buffer });

    const result = await parser.getText();

    await parser.destroy();

    return result.text;
  }

  // DOCX
  if (
    mimetype ===
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
  ) {
    const result = await mammoth.extractRawText({
      buffer,
    });

    return result.value;
  }

  // DOC
  if (mimetype === "application/msword") {
    throw new Error(
      "DOC files are currently not supported. Please upload DOCX or PDF.",
    );
  }

  throw new Error("Unsupported document type");
};

export default parseDocument;
