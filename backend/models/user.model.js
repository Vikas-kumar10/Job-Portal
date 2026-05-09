import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  phoneNumber: {
    type: String,
    required: true
  },
  password: {
    type: String,
    required: true
  },
  role: {
    type: String,
    enum: ["student", "recruiter"],
    required: true,
  },
  profile: {
    bio: { type: String },
    skills: [{ type: String }],
    resume: [
      {
        url: String,
        originalName: String
      }
    ],
    company: {
      type: mongoose.Schema.ObjectId,
      ref: "Company"
    },
    profilePhoto: {
      type: String,
      default: ""
    }
  }
}, { timestamps: true });

export const userModel = mongoose.model("User", userSchema);