import mongoose from 'mongoose';

const researchSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String },
    abstract: { type: String },
    domain: { type: String },
    documentType: { type: String },
    guide: { type: String },
    studentName: { type: String },
    email: { type: String },
    coAuthors: [String],
    pdfUrl: { type: String },
    status: { 
        type: String, 
        enum: ["Draft", "Under Review", "Approved", "Rejected", "Published"], 
        default: 'Under Review' 
    },
    feedback: { type: String },
    publicationDate: { type: Date },
    link: { type: String },
}, { timestamps: true });

const Research = mongoose.model('Research', researchSchema);
export default Research;
