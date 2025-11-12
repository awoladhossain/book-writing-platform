import fs from "fs";
import multer from "multer";
import path from "path";

// * create uploads directory if its doesnt exist
const uploadsDir = path.join(process.cwd(), "uploads");
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// * set up storage engine
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadsDir);
  },
  filename: function (req, file, cb) {
    cb(
      null,
      `${file.fieldname}-${Date.now()}${path.extname(file.originalname)}`
    );
  },
});

// * check the file type
function checkFileType(file, cb) {
  const fileTypes = /jpg|jpeg|png|gif/;
  const extname = fileTypes.test(
    path.extname(file.originalname).toLocaleLowerCase()
  );
  const mimeType = fileTypes.test(file.mimetype);

  if (extname && mimeType) {
    return cb(null, true);
  } else {
    cb(new Error("Images only"));
  }
}

// * initalize upload

export const upload = multer({
  storage,
  limits: { fileSize: 2 * 1024 * 1024 }, //2MB limit
  fileFilter: function (req, file, cb) {
    checkFileType(file, cb);
  },
}).single("coverImage"); //* field name for the upload file is coverImage
