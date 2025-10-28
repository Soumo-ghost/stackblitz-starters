import mongoose from 'mongoose';
const hospitalHours = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    addressL1: {
      type: String,
      required: true,
    },
    addressL2: {
      type: String,
    },
    city: {
      type: String,
      required: true,
    },
    pin: {
      type: String,
      required: true,
    },
    spcalizedIn: [
      {
        type: String,
      },
    ],
  },
  { timestamps: true }
);
const hospitalSchema = new mongoose.Schema({}, { timestamps: true });
export const Hospital = mongoose.model('Hospital', hospitalSchema);
