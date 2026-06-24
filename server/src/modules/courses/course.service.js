import Course from './course.model.js';
import { ApiError } from '../../errors/ApiError.js';
import { uploadOnCloudinary } from '../../utils/cloudinary.js';
import { CLOUDINARY_FOLDERS } from '../../constants/cloudinaryFolders.js';
import { COURSE_STATUSES } from '../../constants/statuses.js';

/**
 * Parse JSON fields that arrive as strings from FormData.
 */
const parseFormDataFields = (body) => ({
    instructor: typeof body.instructor === 'string' ? JSON.parse(body.instructor) : body.instructor,
    syllabus: typeof body.syllabus === 'string' ? JSON.parse(body.syllabus) : body.syllabus,
    learnings: typeof body.learnings === 'string' ? JSON.parse(body.learnings) : body.learnings,
    objectives: typeof body.objectives === 'string' ? JSON.parse(body.objectives) : body.objectives,
});

/**
 * Upload poster and instructor photo files to Cloudinary if present.
 */
const uploadCourseFiles = async (files, existingPosterUrl, existingInstructorPhotoUrl) => {
    let posterUrl = existingPosterUrl;
    let instructorPhotoUrl = existingInstructorPhotoUrl;

    if (files?.posterFile) {
        const poster = await uploadOnCloudinary(files.posterFile[0].path, CLOUDINARY_FOLDERS.COURSE_POSTERS);
        if (poster) posterUrl = poster.secure_url;
    }

    if (files?.instructorPhoto) {
        const photo = await uploadOnCloudinary(files.instructorPhoto[0].path, CLOUDINARY_FOLDERS.COURSE_POSTERS);
        if (photo) instructorPhotoUrl = photo.secure_url;
    }

    return { posterUrl, instructorPhotoUrl };
};

export const createCourse = async (body, files) => {
    const { instructor, syllabus, learnings, objectives, ...rest } = body;

    // Safety: strip blob URLs
    if (rest.posterUrl?.startsWith('blob:')) rest.posterUrl = undefined;

    const parsed = parseFormDataFields({ instructor, syllabus, learnings, objectives });
    const { posterUrl, instructorPhotoUrl } = await uploadCourseFiles(files, rest.posterUrl, parsed.instructor?.photoUrl);

    const course = await Course.create({
        ...rest,
        objectives: parsed.objectives,
        learnings: parsed.learnings,
        syllabus: parsed.syllabus,
        posterUrl: posterUrl || undefined,
        instructor: { ...parsed.instructor, photoUrl: instructorPhotoUrl || undefined },
    });

    return course;
};

export const getAllCourses = async (status) => {
    const filter = { status: status || 'Published' };
    return Course.find(filter).sort({ createdAt: -1 });
};

export const getCourseById = async (id) => {
    const course = await Course.findById(id);
    if (!course) throw new ApiError(404, 'Course not found');
    return course;
};

export const updateCourse = async (id, body, files) => {
    const existing = await Course.findById(id);
    if (!existing) throw new ApiError(404, 'Course not found');

    const { instructor, syllabus, learnings, objectives, ...rest } = body;
    if (rest.posterUrl?.startsWith('blob:')) rest.posterUrl = undefined;

    const parsed = parseFormDataFields({ instructor, syllabus, learnings, objectives });
    const { posterUrl, instructorPhotoUrl } = await uploadCourseFiles(
        files,
        rest.posterUrl || existing.posterUrl,
        parsed.instructor?.photoUrl || existing.instructor?.photoUrl
    );

    const updated = await Course.findByIdAndUpdate(
        id,
        {
            ...rest,
            objectives: parsed.objectives,
            learnings: parsed.learnings,
            syllabus: parsed.syllabus,
            posterUrl,
            instructor: { ...parsed.instructor, photoUrl: instructorPhotoUrl },
        },
        { returnDocument: 'after', runValidators: true }
    );

    if (!updated) throw new ApiError(404, 'Course not found');
    return updated;
};

export const deleteCourse = async (id) => {
    const deleted = await Course.findByIdAndDelete(id);
    if (!deleted) throw new ApiError(404, 'Course not found');
};

export const updateCourseStatus = async (id, status) => {
    if (!COURSE_STATUSES.includes(status)) throw new ApiError(400, 'Invalid status');
    const updated = await Course.findByIdAndUpdate(
        id,
        { status },
        { returnDocument: 'after', runValidators: true }
    );
    if (!updated) throw new ApiError(404, 'Course not found');
    return updated;
};
