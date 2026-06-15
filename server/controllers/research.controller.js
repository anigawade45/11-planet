import ResearchInquiry from "../models/Research.model.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";

// @desc    Submit a new research mentorship / guidance inquiry
// @route   POST /api/research/inquiry
// @access  Public
const submitResearchInquiry = asyncHandler(async (req, res) => {
    const { fullName, email, contactNo, domain, researchTopic, message } = req.body;

    // Validate required fields
    if (!fullName || !email || !researchTopic || !message) {
        throw new ApiError(400, "Please fill in all required fields (fullName, email, researchTopic, message).");
    }

    // Capture Clerk userId if request was authenticated (looseAuth / requireAuth context)
    const clerkUserId = req.userId || null;

    const inquiry = await ResearchInquiry.create({
        fullName,
        email,
        contactNo: contactNo || "",
        domain: domain || "Software",
        researchTopic,
        message,
        clerkUserId
    });

    return res.status(201).json({
        success: true,
        message: "Research guidance inquiry submitted successfully.",
        inquiry
    });
});

export {
    submitResearchInquiry
};
