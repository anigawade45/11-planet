async function checkCourses() {
  try {
    const response = await fetch('http://localhost:5000/api/courses');
    const data = await response.json();
    console.log("Courses count:", data.data.length);
    if (data.data.length > 0) {
      console.log("First course posterUrl:", data.data[0].posterUrl);
    }
  } catch (error) {
    console.error("Error fetching courses:", error.message);
  }
}

checkCourses();
