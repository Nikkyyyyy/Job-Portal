const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
  {
    jobId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Job",
      required: true,
    },

    jobTitle: {
      type: String,
      required: true,
      trim: true,
    },

    company: {
      type: String,
      required: true,
      trim: true,
    },

    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 60,
    },

    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },

    phone: {
      type: String,
      required: true,
      trim: true,
    },

    coverLetter: {
      type: String,
      required: true,
      trim: true,
      minlength: 30,
      maxlength: 2000,
    },

    status: {
      type: String,
      enum: ["Submitted", "Reviewed", "Shortlisted", "Rejected"],
      default: "Submitted",
    },
  },
  {
    timestamps: true,
  }
);

// Prevent the same email from applying twice to one job.
applicationSchema.index({ jobId: 1, email: 1 }, { unique: true });

const Application = mongoose.model("Application", applicationSchema);

module.exports = Application;
