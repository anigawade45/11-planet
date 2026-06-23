import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const srcDir = path.join(__dirname, 'src');
const featuresDir = path.join(srcDir, 'features');

const featureList = ['users', 'settings'];
const subDirs = [
  'components',
  'data',
  'utils',
  'hooks',
  'apis',
  'routes',
  'constants',
  'css',
  'lib',
  'pages'
];

// Create subdirs for each new feature
featureList.forEach(feat => {
  const featPath = path.join(featuresDir, feat);
  if (!fs.existsSync(featPath)) {
    fs.mkdirSync(featPath, { recursive: true });
    console.log(`Created feature folder: ${featPath}`);
  }
  subDirs.forEach(sub => {
    const subPath = path.join(featPath, sub);
    if (!fs.existsSync(subPath)) {
      fs.mkdirSync(subPath, { recursive: true });
      console.log(`Created subdir: ${subPath}`);
    }
  });
});

// Move Users.jsx
const oldUsersPath = path.join(srcDir, 'pages', 'Users.jsx');
const newUsersPath = path.join(featuresDir, 'users', 'pages', 'Users.jsx');
if (fs.existsSync(oldUsersPath)) {
  fs.renameSync(oldUsersPath, newUsersPath);
  console.log(`Moved Users.jsx to: ${newUsersPath}`);
} else {
  console.log(`Users.jsx not found at: ${oldUsersPath}`);
}

// Move Settings.jsx
const oldSettingsPath = path.join(srcDir, 'pages', 'Settings.jsx');
const newSettingsPath = path.join(featuresDir, 'settings', 'pages', 'Settings.jsx');
if (fs.existsSync(oldSettingsPath)) {
  fs.renameSync(oldSettingsPath, newSettingsPath);
  console.log(`Moved Settings.jsx to: ${newSettingsPath}`);
} else {
  console.log(`Settings.jsx not found at: ${oldSettingsPath}`);
}

// Check and remove src/pages directory if empty
const pagesDir = path.join(srcDir, 'pages');
if (fs.existsSync(pagesDir)) {
  const files = fs.readdirSync(pagesDir);
  if (files.length === 0) {
    fs.rmdirSync(pagesDir);
    console.log(`Removed empty pages directory: ${pagesDir}`);
  } else {
    console.log(`Pages directory not empty: ${files.join(', ')}`);
  }
}
