const mongoose = require('mongoose');

const ServiceSchema = new mongoose.Schema(
  { title: String, price: Number, description: String },
  { _id: false }
);

const FreelancerSchema = new mongoose.Schema({
  slug: { type: String, unique: true, required: true },
  name: { type: String, required: true },
  photo: String,
  title: String,
  category: String,
  location: String,
  hourlyRate: Number,
  rating: Number,
  reviews: Number,
  jobsCompleted: Number,
  responseTime: String,
  languages: [String],
  skills: [String],
  bio: String,
  color: String,
  services: [ServiceSchema],
});

module.exports =
  mongoose.models.Freelancer || mongoose.model('Freelancer', FreelancerSchema);
