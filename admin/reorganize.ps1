# PowerShell reorganization script for 11-Planet Admin frontend

$features = @("auth", "dashboard", "courses", "internships", "projects", "research", "service-inquiries", "custom-projects")
$subdirs = @("components", "data", "utils", "hooks", "apis", "routes", "constants", "css", "lib", "pages")

# 1. Create directories
foreach ($f in $features) {
    foreach ($s in $subdirs) {
        $path = "src/features/$f/$s"
        if (!(Test-Path $path)) {
            New-Item -ItemType Directory -Force -Path $path | Out-Null
        }
    }
}

# Helper to Move File if it exists
function Move-FileSafe($src, $dest) {
    if (Test-Path $src) {
        Move-Item -Path $src -Destination $dest -Force
        Write-Host "Moved $src to $dest"
    } else {
        Write-Host "Warning: $src does not exist"
    }
}

# 2. Move Auth Files
Move-FileSafe "src/pages/Login.jsx" "src/features/auth/pages/Login.jsx"
Move-FileSafe "src/pages/Login.css" "src/features/auth/css/Login.css"

# 3. Move Dashboard Files
Move-FileSafe "src/pages/Dashboard.jsx" "src/features/dashboard/pages/Dashboard.jsx"
Move-FileSafe "src/pages/Dashboard.css" "src/features/dashboard/css/Dashboard.css"

# 4. Move Courses Files
Move-FileSafe "src/pages/Courses.jsx" "src/features/courses/pages/Courses.jsx"
Move-FileSafe "src/pages/Courses.css" "src/features/courses/css/Courses.css"
Move-FileSafe "src/pages/CourseEnrollments.jsx" "src/features/courses/pages/CourseEnrollments.jsx"
Move-FileSafe "src/components/courses/CourseForm.jsx" "src/features/courses/components/CourseForm.jsx"
Move-FileSafe "src/components/courses/CourseForm.css" "src/features/courses/css/CourseForm.css"
Move-FileSafe "src/components/courses/CoursePreview.jsx" "src/features/courses/components/CoursePreview.jsx"

# 5. Move Internships Files
Move-FileSafe "src/pages/Internships.jsx" "src/features/internships/pages/Internships.jsx"
Move-FileSafe "src/pages/Internships.css" "src/features/internships/css/Internships.css"
Move-FileSafe "src/pages/InternshipEnrollments.jsx" "src/features/internships/pages/InternshipEnrollments.jsx"
Move-FileSafe "src/components/internships/InternshipForm.jsx" "src/features/internships/components/InternshipForm.jsx"
Move-FileSafe "src/components/internships/InternshipForm.css" "src/features/internships/css/InternshipForm.css"

# 6. Move Student Projects Files
Move-FileSafe "src/pages/Projects.jsx" "src/features/projects/pages/Projects.jsx"
Move-FileSafe "src/components/projects/ProjectForm.jsx" "src/features/projects/components/ProjectForm.jsx"

# 7. Move Research Files
Move-FileSafe "src/pages/Research.jsx" "src/features/research/pages/Research.jsx"
Move-FileSafe "src/pages/Research.css" "src/features/research/css/Research.css"
Move-FileSafe "src/pages/ResearchDetails.jsx" "src/features/research/pages/ResearchDetails.jsx"

# 8. Move Service Inquiries Files
Move-FileSafe "src/pages/ServiceInquiries.jsx" "src/features/service-inquiries/pages/ServiceInquiries.jsx"
Move-FileSafe "src/pages/ServiceInquiryDetails.jsx" "src/features/service-inquiries/pages/ServiceInquiryDetails.jsx"

# 9. Move Custom Projects Files
Move-FileSafe "src/pages/CustomProjects.jsx" "src/features/custom-projects/pages/CustomProjects.jsx"
Move-FileSafe "src/pages/CustomProjectDetails.jsx" "src/features/custom-projects/pages/CustomProjectDetails.jsx"

# 10. Remove old directories
$dirsToRemove = @("src/components/courses", "src/components/internships", "src/components/projects")
foreach ($d in $dirsToRemove) {
    if (Test-Path $d) {
        Remove-Item -Path $d -Recurse -Force
        Write-Host "Removed directory $d"
    }
}
