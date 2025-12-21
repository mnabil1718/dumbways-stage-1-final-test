import path from "path";
import { fileURLToPath } from "url";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
import { nav, work, projects, tech } from './data.js';


export const downloadFileHandler = (req, res) => {
  const filename = req.params.filename;
  const filePath = path.join(__dirname, 'public', 'assets', filename);
  res.download(filePath, filename, (err) => {
    if (err) {
      console.error('Error downloading file:', err);
      res.status(404).send('File not found');
    }
  });
};

export const getIndexPageHandler = (_, res) => {
  res.render('index', { nav, tech, work, projects });
}

