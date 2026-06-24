import CustomProject from './customProject.model.js';
import { ApiError } from '../../errors/ApiError.js';
import { uploadOnCloudinary } from '../../utils/cloudinary.js';
import { CLOUDINARY_FOLDERS } from '../../constants/cloudinaryFolders.js';
import { CONTACT_STATUSES } from '../../constants/statuses.js';

export const submitCustomProjectInquiry = async (body, file, userId) => {
    const {
        projectName, student1Name, student1Email, student1Contact,
        student2Name, student2Email, student2Contact, domain, techStack, projectIdea,
    } = body;

    if (!projectName || !student1Name || !student1Email || !student1Contact ||
        !student2Name || !student2Email || !student2Contact || !domain || !projectIdea) {
        throw new ApiError(400, 'Please fill in all required details.');
    }

    // Validate students are different
    if (student1Name.trim().toLowerCase() === student2Name.trim().toLowerCase()) {
        throw new ApiError(400, 'Student 1 and Student 2 cannot have the same name.');
    }
    if (student1Email.trim().toLowerCase() === student2Email.trim().toLowerCase()) {
        throw new ApiError(400, 'Student 1 and Student 2 cannot have the same email address.');
    }
    if (student1Contact.trim() === student2Contact.trim()) {
        throw new ApiError(400, 'Student 1 and Student 2 cannot have the same contact number.');
    }

    if (!file) throw new ApiError(400, 'Please upload the project outline document.');

    const uploadResult = await uploadOnCloudinary(file.path, CLOUDINARY_FOLDERS.CUSTOM_PROJECTS);
    if (!uploadResult) throw new ApiError(500, 'Failed to upload document to Cloudinary.');

    return CustomProject.create({
        projectName, student1Name, student1Email, student1Contact,
        student2Name, student2Email, student2Contact, domain,
        techStack: techStack || '',
        projectIdea,
        documentName: file.originalname,
        documentPath: uploadResult.secure_url,
        clerkUserId: userId || null,
    });
};

export const getAllCustomProjects = async () => {
    return CustomProject.find().sort({ createdAt: -1 });
};

export const getCustomProjectById = async (id) => {
    const project = await CustomProject.findById(id);
    if (!project) throw new ApiError(404, 'Custom project inquiry not found.');
    return project;
};

export const updateCustomProjectStatus = async (id, contactStatus) => {
    if (!CONTACT_STATUSES.includes(contactStatus)) {
        throw new ApiError(400, `Invalid contactStatus. Must be one of: ${CONTACT_STATUSES.join(', ')}`);
    }
    const project = await CustomProject.findById(id);
    if (!project) throw new ApiError(404, 'Custom project inquiry not found.');
    project.contactStatus = contactStatus;
    await project.save();
    return project;
};
