import Course from '../models/Course.model.js';
import { ApiError } from '../utils/ApiError.js';
import { uploadOnCloudinary } from '../utils/cloudinary.js';

// Create a new course
export const createCourse = async (req, res, next) => {
  try {
    console.log("Create Course Request Body:", req.body);
    console.log("Create Course Request Files:", req.files);
    const { instructor, syllabus, learnings, ...rest } = req.body;

    // Safety: ensure no blob URLs slip through
    if (rest.posterUrl && rest.posterUrl.startsWith('blob:')) rest.posterUrl = undefined;
    
    // Parse JSON strings if they come from FormData
    const parsedInstructor = typeof instructor === 'string' ? JSON.parse(instructor) : instructor;
    const parsedSyllabus = typeof syllabus === 'string' ? JSON.parse(syllabus) : syllabus;
    const parsedLearnings = typeof learnings === 'string' ? JSON.parse(learnings) : learnings;
    const parsedObjectives = typeof rest.objectives === 'string' ? JSON.parse(rest.objectives) : rest.objectives;

    let posterUrl = rest.posterUrl;
    let instructorPhotoUrl = parsedInstructor?.photoUrl;

    if (req.files?.posterFile) {
      console.log("Processing poster file...");
      const posterLocalPath = req.files.posterFile[0].path;
      const poster = await uploadOnCloudinary(posterLocalPath);
      if (poster) {
        posterUrl = poster.secure_url;
      } else {
        console.error("Poster upload to Cloudinary failed");
      }
    }

    if (req.files?.instructorPhoto) {
      console.log("Processing instructor photo...");
      const instructorPhotoLocalPath = req.files.instructorPhoto[0].path;
      const photo = await uploadOnCloudinary(instructorPhotoLocalPath);
      if (photo) {
        instructorPhotoUrl = photo.secure_url;
      } else {
        console.error("Instructor photo upload to Cloudinary failed");
      }
    }

    const courseData = {
      ...rest,
      objectives: parsedObjectives,
      learnings: parsedLearnings,
      syllabus: parsedSyllabus,
      posterUrl: posterUrl || undefined,
      instructor: {
        ...parsedInstructor,
        photoUrl: instructorPhotoUrl || undefined,
      },
    };

    const course = new Course(courseData);
    const savedCourse = await course.save();
    res.status(201).json({ success: true, data: savedCourse });
  } catch (error) {
    next(new ApiError(400, 'Failed to create course', [error.message]));
  }
};

// Get all courses (with optional status filter)
export const getAllCourses = async (req, res, next) => {
  try {
    const filter = { status: 'Published' };
    if (req.query.status) {
      filter.status = req.query.status;
    }
    const courses = await Course.find(filter).sort({ createdAt: -1 });
    res.status(200).json({ success: true, data: courses });
  } catch (error) {
    next(new ApiError(500, 'Failed to fetch courses', [error.message]));
  }
};

// Get a single course by ID
export const getCourseById = async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) {
      return next(new ApiError(404, 'Course not found'));
    }
    res.status(200).json({ success: true, data: course });
  } catch (error) {
    next(new ApiError(500, 'Failed to fetch course', [error.message]));
  }
};

// Update a course
export const updateCourse = async (req, res, next) => {
  try {
    console.log("Update Course ID:", req.params.id);
    console.log("Update Course Request Body:", req.body);
    console.log("Update Course Request Files:", req.files);
    const { instructor, syllabus, learnings, ...rest } = req.body;

    // Safety: ensure no blob URLs slip through
    if (rest.posterUrl && rest.posterUrl.startsWith('blob:')) rest.posterUrl = undefined;

    // Parse JSON strings if they come from FormData
    const parsedInstructor = typeof instructor === 'string' ? JSON.parse(instructor) : instructor;
    const parsedSyllabus = typeof syllabus === 'string' ? JSON.parse(syllabus) : syllabus;
    const parsedLearnings = typeof learnings === 'string' ? JSON.parse(learnings) : learnings;
    const parsedObjectives = typeof rest.objectives === 'string' ? JSON.parse(rest.objectives) : rest.objectives;

    // Get existing course to preserve URLs if not provided
    const existingCourse = await Course.findById(req.params.id);
    if (!existingCourse) {
      return next(new ApiError(404, 'Course not found'));
    }

    let posterUrl = rest.posterUrl || existingCourse.posterUrl;
    let instructorPhotoUrl = parsedInstructor?.photoUrl || existingCourse.instructor?.photoUrl;

    if (req.files?.posterFile) {
      console.log("Processing poster file for update...");
      const posterLocalPath = req.files.posterFile[0].path;
      const poster = await uploadOnCloudinary(posterLocalPath);
      if (poster) {
        posterUrl = poster.secure_url;
      } else {
        console.error("Poster update to Cloudinary failed");
      }
    }

    if (req.files?.instructorPhoto) {
      console.log("Processing instructor photo for update...");
      const instructorPhotoLocalPath = req.files.instructorPhoto[0].path;
      const photo = await uploadOnCloudinary(instructorPhotoLocalPath);
      if (photo) {
        instructorPhotoUrl = photo.secure_url;
      } else {
        console.error("Instructor photo update to Cloudinary failed");
      }
    }

    const updateData = {
      ...rest,
      objectives: parsedObjectives,
      learnings: parsedLearnings,
      syllabus: parsedSyllabus,
      posterUrl,
      instructor: {
        ...parsedInstructor,
        photoUrl: instructorPhotoUrl,
      },
    };

    const updatedCourse = await Course.findByIdAndUpdate(
      req.params.id,
      updateData,
      { returnDocument: 'after', runValidators: true }
    );
    if (!updatedCourse) {
      return next(new ApiError(404, 'Course not found'));
    }
    res.status(200).json({ success: true, data: updatedCourse });
  } catch (error) {
    next(new ApiError(400, 'Failed to update course', [error.message]));
  }
};

// Delete a course
export const deleteCourse = async (req, res, next) => {
  try {
    const deletedCourse = await Course.findByIdAndDelete(req.params.id);
    if (!deletedCourse) {
      return next(new ApiError(404, 'Course not found'));
    }
    res.status(200).json({ success: true, message: 'Course deleted successfully' });
  } catch (error) {
    next(new ApiError(500, 'Failed to delete course', [error.message]));
  }
};

// Update course status (Publish/Draft)
export const updateCourseStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    if (!['Draft', 'Published'].includes(status)) {
      return next(new ApiError(400, 'Invalid status'));
    }
    const updatedCourse = await Course.findByIdAndUpdate(
      req.params.id,
      { status },
      { returnDocument: 'after', runValidators: true }
    );
    if (!updatedCourse) {
      return next(new ApiError(404, 'Course not found'));
    }
    res.status(200).json({ success: true, data: updatedCourse });
  } catch (error) {
    next(new ApiError(400, 'Failed to update course status', [error.message]));
  }
};
