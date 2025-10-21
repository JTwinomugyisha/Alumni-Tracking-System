const mongoose = require('mongoose');

const alumniSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  personalInfo: {
    firstName: { 
      type: String, 
      required: [true, 'First name is required'],
      trim: true 
    },
    lastName: { 
      type: String, 
      required: [true, 'Last name is required'],
      trim: true 
    },
    dateOfBirth: Date,
    gender: {
      type: String,
      enum: ['Male', 'Female', 'Other', 'Prefer not to say']
    },
    phone: String,
    location: String,
    profilePhoto: {
      type: String,
      default: '/images/default-avatar.png'
    }
  },
  academicInfo: {
    graduationYear: {
      type: Number,
      required: [true, 'Graduation year is required']
    },
    programsCompleted: [{
      programName: {
        type: String,
        enum: [
          'CSE - Javascript',
          'CSE - Python',
          'Foundations of Software Development',
          'Data Science and Machine Learning',
          'AI and Machine Learning',
          'Apprenticeship'
        ]
      },
      completionDate: Date
    }],
    formalEducation: {
      type: String,
      enum: ['UCE or equivalent', 'UACE or equivalent', 'Certificate', 
             'Diploma', "Bachelor's", "Master's", 'PhD']
    },
    certifications: [String]
  },
  currentEmployment: {
    status: {
      type: String,
      enum: ['Employed', 'Freelance / Gigs', 'No'],
      required: true,
      default: 'No'
    },
    company: String,
    position: String,
    startDate: Date,
    salaryRange: {
      type: String,
      enum: ['Below 500k', '500k-1M', '1M-2M', '2M-5M', 'Above 5M', 'Prefer not to say']
    },
    workRelevance: {
      type: String,
      enum: ['Relevant', 'Somewhat Relevant', 'Not Relevant']
    }
  },
  skills: [{
    skillName: {
      type: String,
      required: true
    },
    category: {
      type: String,
      enum: ['Technical', 'Soft Skills', 'Tools', 'Languages'],
      default: 'Technical'
    },
    proficiencyLevel: {
      type: Number,
      min: 1,
      max: 5,
      default: 3
    },
    acquiredDate: {
      type: Date,
      default: Date.now
    }
  }],
  privacySettings: {
    profileVisibility: {
      type: String,
      enum: ['public', 'alumni-only', 'private'],
      default: 'alumni-only'
    },
    shareSalaryInfo: {
      type: Boolean,
      default: false
    },
    allowEmployerContact: {
      type: Boolean,
      default: true
    }
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Update the updatedAt field before saving
alumniSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Alumni', alumniSchema);