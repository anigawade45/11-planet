import StudentProject from "../models/StudentProject.model.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import { uploadOnCloudinary } from "../utils/cloudinary.js";

// @desc    Create a new student project
// @route   POST /api/admin/student-projects
// @access  Private/Admin
const createProject = asyncHandler(async (req, res) => {
    const { 
        name, category, subcategory, domain, tags, 
        details, videoDemoLink, basePrice, discountedPrice, documentPrice 
    } = req.body;

    if (!name || !category || !subcategory || !details || basePrice === undefined || discountedPrice === undefined || documentPrice === undefined) {
        throw new ApiError(400, "Please provide all required fields.");
    }

    // Handle poster upload
    let posterPath = "";
    if (req.files && req.files.poster && req.files.poster[0]) {
        const uploadResult = await uploadOnCloudinary(req.files.poster[0].path, "projects_posters");
        if (!uploadResult) {
            throw new ApiError(500, "Failed to upload poster image to Cloudinary.");
        }
        posterPath = uploadResult.secure_url;
    } else {
        throw new ApiError(400, "Poster image is required.");
    }

    // Handle optional document upload
    let documentPath = "";
    if (req.files && req.files.document && req.files.document[0]) {
        const docUploadResult = await uploadOnCloudinary(req.files.document[0].path, "projects_documents");
        if (docUploadResult) {
            documentPath = docUploadResult.secure_url;
        }
    }

    const tagsArray = tags ? (Array.isArray(tags) ? tags : JSON.parse(tags)) : [];

    const project = await StudentProject.create({
        name,
        category,
        subcategory,
        domain: domain || "",
        tags: tagsArray,
        details,
        posterPath,
        videoDemoLink: videoDemoLink || "",
        basePrice: Number(basePrice),
        discountedPrice: Number(discountedPrice),
        documentPrice: Number(documentPrice),
        documentPath
    });

    return res.status(201).json({
        success: true,
        message: "Project created successfully",
        data: project
    });
});

// @desc    Get student project list, optionally filtered by category/subcategory/domain/search
// @route   GET /api/projects
// @access  Public
const getProjects = asyncHandler(async (req, res) => {
    const { category, subcategory, domain, search } = req.query;
    const filter = {};

    if (category) filter.category = new RegExp(`^${category}$`, 'i');
    if (subcategory) filter.subcategory = new RegExp(`^${subcategory}$`, 'i');
    if (domain) filter.domain = new RegExp(`^${domain}$`, 'i');
    if (search) {
        const text = new RegExp(search, 'i');
        filter.$or = [
            { name: text },
            { details: text },
            { domain: text },
        ];
    }

    const projects = await StudentProject.find(filter).sort({ createdAt: -1 });
    return res.status(200).json({
        success: true,
        data: projects
    });
});

// @desc    Get a single student project by id
// @route   GET /api/projects/:id
// @access  Public
const getProjectById = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const project = await StudentProject.findById(id);

    if (!project) {
        throw new ApiError(404, 'Project not found');
    }

    return res.status(200).json({
        success: true,
        data: project
    });
});

// @desc    Update a student project
// @route   PATCH /api/admin/student-projects/:id
// @access  Private/Admin
const updateProject = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const { 
        name, category, subcategory, domain, tags, 
        details, videoDemoLink, basePrice, discountedPrice, documentPrice 
    } = req.body;

    const project = await StudentProject.findById(id);
    if (!project) {
        throw new ApiError(404, "Project not found");
    }

    // Handle poster upload
    if (req.files && req.files.poster && req.files.poster[0]) {
        const uploadResult = await uploadOnCloudinary(req.files.poster[0].path, "projects_posters");
        if (uploadResult) {
            project.posterPath = uploadResult.secure_url;
        }
    }

    // Handle document upload
    if (req.files && req.files.document && req.files.document[0]) {
        const docUploadResult = await uploadOnCloudinary(req.files.document[0].path, "projects_documents");
        if (docUploadResult) {
            project.documentPath = docUploadResult.secure_url;
        }
    }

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

    return res.status(200).json({
        success: true,
        message: "Project updated successfully",
        data: project
    });
});

// @desc    Delete a student project
// @route   DELETE /api/admin/student-projects/:id
// @access  Private/Admin
const deleteProject = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const project = await StudentProject.findByIdAndDelete(id);
    
    if (!project) {
        throw new ApiError(404, "Project not found");
    }

    return res.status(200).json({
        success: true,
        message: "Project deleted successfully"
    });
});

export {
    createProject,
    getProjects,
    getProjectById,
    updateProject,
    deleteProject
};
