import Internship from '../models/Internship.model.js';
import { ApiError } from '../utils/ApiError.js';
import { uploadOnCloudinary } from '../utils/cloudinary.js';

// Create a new internship
export const createInternship = async (req, res, next) => {
  try {
    const { mentor, skills, requirements, whatYouLearn, ...rest } = req.body;

    // Safety: ensure no blob URLs slip through
    if (rest.posterUrl && rest.posterUrl.startsWith('blob:')) rest.posterUrl = undefined;
    
    // Parse JSON strings if they come from FormData
    const parsedMentor = typeof mentor === 'string' ? JSON.parse(mentor) : mentor;
    const parsedSkills = typeof skills === 'string' ? JSON.parse(skills) : skills;
    const parsedRequirements = typeof requirements === 'string' ? JSON.parse(requirements) : requirements;
    const parsedWhatYouLearn = typeof whatYouLearn === 'string' ? JSON.parse(whatYouLearn) : whatYouLearn;

    let posterUrl = rest.posterUrl;
    let mentorPhotoUrl = parsedMentor?.photoUrl;

    if (req.files?.posterFile) {
      const posterLocalPath = req.files.posterFile[0].path;
      const poster = await uploadOnCloudinary(posterLocalPath);
      if (poster) {
        posterUrl = poster.secure_url;
      }
    }

    if (req.files?.mentorPhoto) {
      const mentorPhotoLocalPath = req.files.mentorPhoto[0].path;
      const photo = await uploadOnCloudinary(mentorPhotoLocalPath);
      if (photo) {
        mentorPhotoUrl = photo.secure_url;
      }
    }

    const internshipData = {
      ...rest,
      skills: parsedSkills,
      requirements: parsedRequirements,
      whatYouLearn: parsedWhatYouLearn,
      posterUrl: posterUrl || undefined,
      mentor: {
        ...parsedMentor,
        photoUrl: mentorPhotoUrl || undefined,
      },
    };

    const internship = new Internship(internshipData);
    const savedInternship = await internship.save();
    res.status(201).json({ success: true, data: savedInternship });
  } catch (error) {
    next(new ApiError(400, 'Failed to create internship', [error.message]));
  }
};

// Get all internships (with optional status filter)
export const getAllInternships = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.status) {
      filter.status = req.query.status;
    }
    const internships = await Internship.find(filter).sort({ createdAt: -1 });
    res.status(200).json({ success: true, data: internships });
  } catch (error) {
    next(new ApiError(500, 'Failed to fetch internships', [error.message]));
  }
};

// Get a single internship by ID
export const getInternshipById = async (req, res, next) => {
  try {
    const internship = await Internship.findById(req.params.id);
    if (!internship) {
      return next(new ApiError(404, 'Internship not found'));
    }
    res.status(200).json({ success: true, data: internship });
  } catch (error) {
    next(new ApiError(500, 'Failed to fetch internship', [error.message]));
  }
};

// Update an internship
export const updateInternship = async (req, res, next) => {
  try {
    const { mentor, skills, requirements, whatYouLearn, ...rest } = req.body;

    // Safety: ensure no blob URLs slip through
    if (rest.posterUrl && rest.posterUrl.startsWith('blob:')) rest.posterUrl = undefined;

    // Parse JSON strings if they come from FormData
    const parsedMentor = typeof mentor === 'string' ? JSON.parse(mentor) : mentor;
    const parsedSkills = typeof skills === 'string' ? JSON.parse(skills) : skills;
    const parsedRequirements = typeof requirements === 'string' ? JSON.parse(requirements) : requirements;
    const parsedWhatYouLearn = typeof whatYouLearn === 'string' ? JSON.parse(whatYouLearn) : whatYouLearn;

    // Get existing internship to preserve URLs if not provided
    const existingInternship = await Internship.findById(req.params.id);
    if (!existingInternship) {
      return next(new ApiError(404, 'Internship not found'));
    }

    let posterUrl = rest.posterUrl || existingInternship.posterUrl;
    let mentorPhotoUrl = parsedMentor?.photoUrl || existingInternship.mentor?.photoUrl;

    if (req.files?.posterFile) {
      const posterLocalPath = req.files.posterFile[0].path;
      const poster = await uploadOnCloudinary(posterLocalPath);
      if (poster) {
        posterUrl = poster.secure_url;
      }
    }

    if (req.files?.mentorPhoto) {
      const mentorPhotoLocalPath = req.files.mentorPhoto[0].path;
      const photo = await uploadOnCloudinary(mentorPhotoLocalPath);
      if (photo) {
        mentorPhotoUrl = photo.secure_url;
      }
    }

    const updateData = {
      ...rest,
      skills: parsedSkills,
      requirements: parsedRequirements,
      whatYouLearn: parsedWhatYouLearn,
      posterUrl,
      mentor: {
        ...parsedMentor,
        photoUrl: mentorPhotoUrl,
      },
    };

    const updatedInternship = await Internship.findByIdAndUpdate(
      req.params.id,
      updateData,
      { returnDocument: 'after', runValidators: true }
    );
    if (!updatedInternship) {
      return next(new ApiError(404, 'Internship not found'));
    }
    res.status(200).json({ success: true, data: updatedInternship });
  } catch (error) {
    next(new ApiError(400, 'Failed to update internship', [error.message]));
  }
};

// Delete an internship
export const deleteInternship = async (req, res, next) => {
  try {
    const deletedInternship = await Internship.findByIdAndDelete(req.params.id);
    if (!deletedInternship) {
      return next(new ApiError(404, 'Internship not found'));
    }
    res.status(200).json({ success: true, message: 'Internship deleted successfully' });
  } catch (error) {
    next(new ApiError(500, 'Failed to delete internship', [error.message]));
  }
};

// Update internship status (Active/Closed)
export const updateInternshipStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    if (!['Active', 'Closed'].includes(status)) {
      return next(new ApiError(400, 'Invalid status'));
    }
    const updatedInternship = await Internship.findByIdAndUpdate(
      req.params.id,
      { status },
      { returnDocument: 'after', runValidators: true }
    );
    if (!updatedInternship) {
      return next(new ApiError(404, 'Internship not found'));
    }
    res.status(200).json({ success: true, data: updatedInternship });
  } catch (error) {
    next(new ApiError(400, 'Failed to update internship status', [error.message]));
  }
};
