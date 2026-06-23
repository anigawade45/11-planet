const fs = require('fs');
const path = require('path');

const features = ["auth", "dashboard", "courses", "internships", "projects", "research", "service-inquiries", "custom-projects"];
const subdirs = ["components", "data", "utils", "hooks", "apis", "routes", "constants", "css", "lib", "pages"];

// 1. Create directories
features.forEach(f => {
  subdirs.forEach(s => {
    const dirPath = path.join(__dirname, 'src', 'features', f, s);
    if (!fs.existsSync(dirPath)) {
      fs.mkdirSync(dirPath, { recursive: true });
      console.log(`Created directory: ${dirPath}`);
    }
  });
});

// Helper to move files safely
function moveFileSafe(srcRel, destRel) {
  const src = path.join(__dirname, srcRel);
  const dest = path.join(__dirname, destRel);
  if (fs.existsSync(src)) {
    const parent = path.dirname(dest);
    if (!fs.existsSync(parent)) {
      fs.mkdirSync(parent, { recursive: true });
    }
    fs.renameSync(src, dest);
    console.log(`Moved ${srcRel} -> ${destRel}`);
  } else {
    console.log(`Warning: ${srcRel} does not exist`);
  }
}

// 2. Move Auth Files
moveFileSafe('src/pages/Login.jsx', 'src/features/auth/pages/Login.jsx');
moveFileSafe('src/pages/Login.css', 'src/features/auth/css/Login.css');

// 3. Move Dashboard Files
moveFileSafe('src/pages/Dashboard.jsx', 'src/features/dashboard/pages/Dashboard.jsx');
moveFileSafe('src/pages/Dashboard.css', 'src/features/dashboard/css/Dashboard.css');

// 4. Move Courses Files
moveFileSafe('src/pages/Courses.jsx', 'src/features/courses/pages/Courses.jsx');
moveFileSafe('src/pages/Courses.css', 'src/features/courses/css/Courses.css');
moveFileSafe('src/pages/CourseEnrollments.jsx', 'src/features/courses/pages/CourseEnrollments.jsx');
moveFileSafe('src/components/courses/CourseForm.jsx', 'src/features/courses/components/CourseForm.jsx');
moveFileSafe('src/components/courses/CourseForm.css', 'src/features/courses/css/CourseForm.css');
moveFileSafe('src/components/courses/CoursePreview.jsx', 'src/features/courses/components/CoursePreview.jsx');

// 5. Move Internships Files
moveFileSafe('src/pages/Internships.jsx', 'src/features/internships/pages/Internships.jsx');
moveFileSafe('src/pages/Internships.css', 'src/features/internships/css/Internships.css');
moveFileSafe('src/pages/InternshipEnrollments.jsx', 'src/features/internships/pages/InternshipEnrollments.jsx');
moveFileSafe('src/components/internships/InternshipForm.jsx', 'src/features/internships/components/InternshipForm.jsx');
moveFileSafe('src/components/internships/InternshipForm.css', 'src/features/internships/css/InternshipForm.css');

// 6. Move Student Projects Files
moveFileSafe('src/pages/Projects.jsx', 'src/features/projects/pages/Projects.jsx');
moveFileSafe('src/components/projects/ProjectForm.jsx', 'src/features/projects/components/ProjectForm.jsx');

// 7. Move Research Files
moveFileSafe('src/pages/Research.jsx', 'src/features/research/pages/Research.jsx');
moveFileSafe('src/pages/Research.css', 'src/features/research/css/Research.css');
moveFileSafe('src/pages/ResearchDetails.jsx', 'src/features/research/pages/ResearchDetails.jsx');

// 8. Move Service Inquiries Files
moveFileSafe('src/pages/ServiceInquiries.jsx', 'src/features/service-inquiries/pages/ServiceInquiries.jsx');
moveFileSafe('src/pages/ServiceInquiryDetails.jsx', 'src/features/service-inquiries/pages/ServiceInquiryDetails.jsx');

// 9. Move Custom Projects Files
moveFileSafe('src/pages/CustomProjects.jsx', 'src/features/custom-projects/pages/CustomProjects.jsx');
moveFileSafe('src/pages/CustomProjectDetails.jsx', 'src/features/custom-projects/pages/CustomProjectDetails.jsx');

// 10. Remove old folders
const dirsToRemove = ['src/components/courses', 'src/components/internships', 'src/components/projects'];
dirsToRemove.forEach(d => {
  const p = path.join(__dirname, d);
  if (fs.existsSync(p)) {
    fs.rmSync(p, { recursive: true, force: true });
    console.log(`Removed directory: ${d}`);
  }
});

// Remove old script
const oldScript = path.join(__dirname, 'reorganize.ps1');
if (fs.existsSync(oldScript)) {
  fs.unlinkSync(oldScript);
}
console.log('Reorganization script completed successfully.');
