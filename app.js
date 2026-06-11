import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import multer from "multer";

const app = express();

app.use(
  cors({
    origin: ["http://localhost:5173", "http://10.22.186.197:5173"],
    credentials: true,
  }),
);
app.use(bodyParser.json());
app.use(express.json());
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    const ext = file.originalname.split(".").slice(-1, 2);
    const origName = file.originalname.split(".").slice(0, -1);
    cb(null, `${origName}-${Date.now()}.${ext}`);
  },
});
const upload = multer({ storage });

app.get("/api", (req, res) => {

  res.status(201).json({ message: "hii" });
});

app.post("/api/upload", upload.single("resume"), (req, res) => {
  // console.log(req);
  // console.log(req.file);
  res.status(201).json({ message: "File uploaded successfully" });
});

app.listen(5000, () => {
  console.log("Server is running on port 5000");
});
