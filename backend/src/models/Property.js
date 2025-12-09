import mongoose from 'mongoose';

const amenitySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide amenity name'],
      trim: true,
    },
    icon: {
      type: String,
      default: '',
    },
  },
  { _id: true }
);

const propertySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please provide property title'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Please provide property description'],
    },
    price: {
      type: Number,
      required: [true, 'Please provide property price'],
    },
    pricePerSqft: {
      type: Number,
      default: null,
    },
    propertyType: {
      type: String,
      enum: ['residential', 'commercial', 'land', 'industrial'],
      required: [true, 'Please provide property type'],
    },
    status: {
      type: String,
      enum: ['available', 'sold', 'pending', 'rented'],
      default: 'available',
    },
    address: {
      type: String,
      required: [true, 'Please provide address'],
    },
    city: {
      type: String,
      required: [true, 'Please provide city'],
    },
    state: {
      type: String,
      required: [true, 'Please provide state'],
    },
    zipcode: {
      type: String,
      required: [true, 'Please provide zipcode'],
    },
    latitude: {
      type: Number,
      default: null,
    },
    longitude: {
      type: Number,
      default: null,
    },
    bedrooms: {
      type: Number,
      default: null,
    },
    bathrooms: {
      type: Number,
      default: null,
    },
    squareFeet: {
      type: Number,
      default: null,
    },
    yearBuilt: {
      type: Number,
      default: null,
    },
    amenities: [amenitySchema],
    images: {
      type: [String],
      default: [],
    },
    agentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Please provide agent ID'],
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
    views: {
      type: Number,
      default: 0,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
    updatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

export default mongoose.model('Property', propertySchema);
