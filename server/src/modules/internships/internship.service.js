import Internship from './internship.model.js';
import { ApiError } from '../../errors/ApiError.js';
import { uploadOnCloudinary } from '../../utils/cloudinary.js';
import { CLOUDINARY_FOLDERS } from '../../constants/cloudinaryFolders.js';
import { INTERNSHIP_STATUSES } from '../../constants/statuses.js';

const parseFormDataFields = (body) => ({
    mentor: typeof body.mentor === 'string' ? JSON.parse(body.mentor) : body.mentor,
    skills: typeof body.skills === 'string' ? JSON.parse(body.skills) : body.skills,
    requirements: typeof body.requirements === 'string' ? JSON.parse(body.requirements) : body.requirements,
    whatYouLearn: typeof body.whatYouLearn === 'string' ? JSON.parse(body.whatYouLearn) : body.whatYouLearn,
});

const uploadInternshipFiles = async (files, existingPosterUrl, existingMentorPhotoUrl) => {
    let posterUrl = existingPosterUrl;
    let mentorPhotoUrl = existingMentorPhotoUrl;

    if (files?.posterFile) {
        const poster = await uploadOnCloudinary(files.posterFile[0].path, CLOUDINARY_FOLDERS.INTERNSHIP_POSTERS);
        if (poster) posterUrl = poster.secure_url;
    }
    if (files?.mentorPhoto) {
        const photo = await uploadOnCloudinary(files.mentorPhoto[0].path, CLOUDINARY_FOLDERS.INTERNSHIP_POSTERS);
        if (photo) mentorPhotoUrl = photo.secure_url;
    }

    return { posterUrl, mentorPhotoUrl };
};

export const createInternship = async (body, files) => {
    const { mentor, skills, requirements, whatYouLearn, ...rest } = body;
    if (rest.posterUrl?.startsWith('blob:')) rest.posterUrl = undefined;

    const parsed = parseFormDataFields({ mentor, skills, requirements, whatYouLearn });
    const { posterUrl, mentorPhotoUrl } = await uploadInternshipFiles(files, rest.posterUrl, parsed.mentor?.photoUrl);

    return Internship.create({
        ...rest,
        skills: parsed.skills,
        requirements: parsed.requirements,
        whatYouLearn: parsed.whatYouLearn,
        posterUrl: posterUrl || undefined,
        mentor: { ...parsed.mentor, photoUrl: mentorPhotoUrl || undefined },
    });
};

export const getAllInternships = async (status) => {
    const filter = status ? { status } : {};
    return Internship.find(filter).sort({ createdAt: -1 });
};

export const getInternshipById = async (id) => {
    const internship = await Internship.findById(id);
    if (!internship) throw new ApiError(404, 'Internship not found');
    return internship;
};

export const updateInternship = async (id, body, files) => {
    const existing = await Internship.findById(id);
    if (!existing) throw new ApiError(404, 'Internship not found');

    const { mentor, skills, requirements, whatYouLearn, ...rest } = body;
    if (rest.posterUrl?.startsWith('blob:')) rest.posterUrl = undefined;

    const parsed = parseFormDataFields({ mentor, skills, requirements, whatYouLearn });
    const { posterUrl, mentorPhotoUrl } = await uploadInternshipFiles(
        files,
        rest.posterUrl || existing.posterUrl,
        parsed.mentor?.photoUrl || existing.mentor?.photoUrl
    );

    const updated = await Internship.findByIdAndUpdate(
        id,
        {
            ...rest,
            skills: parsed.skills,
            requirements: parsed.requirements,
            whatYouLearn: parsed.whatYouLearn,
            posterUrl,
            mentor: { ...parsed.mentor, photoUrl: mentorPhotoUrl },
        },
        { returnDocument: 'after', runValidators: true }
    );

    if (!updated) throw new ApiError(404, 'Internship not found');
    return updated;
};

export const deleteInternship = async (id) => {
    const deleted = await Internship.findByIdAndDelete(id);
    if (!deleted) throw new ApiError(404, 'Internship not found');
};

export const updateInternshipStatus = async (id, status) => {
    if (!INTERNSHIP_STATUSES.includes(status)) throw new ApiError(400, 'Invalid status');
    const updated = await Internship.findByIdAndUpdate(id, { status }, { returnDocument: 'after', runValidators: true });
    if (!updated) throw new ApiError(404, 'Internship not found');
    return updated;
};
