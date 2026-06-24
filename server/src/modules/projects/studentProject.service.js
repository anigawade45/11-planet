import StudentProject from './studentProject.model.js';
import { ApiError } from '../../errors/ApiError.js';
import { uploadOnCloudinary } from '../../utils/cloudinary.js';
import { CLOUDINARY_FOLDERS } from '../../constants/cloudinaryFolders.js';

export const createProject = async (body, files) => {
    const { name, category, subcategory, domain, tags, details, videoDemoLink, basePrice, discountedPrice, documentPrice } = body;

    if (!name || !category || !subcategory || !details || basePrice === undefined || discountedPrice === undefined || documentPrice === undefined) {
        throw new ApiError(400, 'Please provide all required fields.');
    }

    if (!files?.poster?.[0]) throw new ApiError(400, 'Poster image is required.');

    const posterResult = await uploadOnCloudinary(files.poster[0].path, CLOUDINARY_FOLDERS.PROJECT_POSTERS);
    if (!posterResult) throw new ApiError(500, 'Failed to upload poster image to Cloudinary.');

    let documentPath = '';
    if (files?.document?.[0]) {
        const docResult = await uploadOnCloudinary(files.document[0].path, CLOUDINARY_FOLDERS.PROJECT_DOCUMENTS);
        if (docResult) documentPath = docResult.secure_url;
    }

    const tagsArray = tags ? (Array.isArray(tags) ? tags : JSON.parse(tags)) : [];

    return StudentProject.create({
        name, category, subcategory,
        domain: domain || '',
        tags: tagsArray, details,
        posterPath: posterResult.secure_url,
        videoDemoLink: videoDemoLink || '',
        basePrice: Number(basePrice),
        discountedPrice: Number(discountedPrice),
        documentPrice: Number(documentPrice),
        documentPath,
    });
};

export const getProjects = async (query) => {
    const { category, subcategory, domain, search } = query;
    const filter = {};
    if (category) filter.category = new RegExp(`^${category}$`, 'i');
    if (subcategory) filter.subcategory = new RegExp(`^${subcategory}$`, 'i');
    if (domain) filter.domain = new RegExp(`^${domain}$`, 'i');
    if (search) {
        const text = new RegExp(search, 'i');
        filter.$or = [{ name: text }, { details: text }, { domain: text }];
    }
    return StudentProject.find(filter).sort({ createdAt: -1 });
};

export const getProjectById = async (id) => {
    const project = await StudentProject.findById(id);
    if (!project) throw new ApiError(404, 'Project not found');
    return project;
};

export const updateProject = async (id, body, files) => {
    const project = await StudentProject.findById(id);
    if (!project) throw new ApiError(404, 'Project not found');

    if (files?.poster?.[0]) {
        const result = await uploadOnCloudinary(files.poster[0].path, CLOUDINARY_FOLDERS.PROJECT_POSTERS);
        if (result) project.posterPath = result.secure_url;
    }
    if (files?.document?.[0]) {
        const result = await uploadOnCloudinary(files.document[0].path, CLOUDINARY_FOLDERS.PROJECT_DOCUMENTS);
        if (result) project.documentPath = result.secure_url;
    }

    const { name, category, subcategory, domain, tags, details, videoDemoLink, basePrice, discountedPrice, documentPrice } = body;
    if (name) project.name = name;
    if (category) project.category = category;
    if (subcategory) project.subcategory = subcategory;
    if (domain !== undefined) project.domain = domain;
    if (tags) project.tags = Array.isArray(tags) ? tags : JSON.parse(tags);
    if (details) project.details = details;
    if (videoDemoLink !== undefined) project.videoDemoLink = videoDemoLink;
    if (basePrice !== undefined) project.basePrice = Number(basePrice);
    if (discountedPrice !== undefined) project.discountedPrice = Number(discountedPrice);
    if (documentPrice !== undefined) project.documentPrice = Number(documentPrice);

    await project.save();
    return project;
};

export const deleteProject = async (id) => {
    const project = await StudentProject.findByIdAndDelete(id);
    if (!project) throw new ApiError(404, 'Project not found');
};
