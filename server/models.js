import mongoose from 'mongoose';

const { Schema, model } = mongoose;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^[+\d][\d\s()-]{6,19}$/;

const str = (max, extra = {}) => ({ type: String, trim: true, maxlength: max, ...extra });
const email = { ...str(254), required: true, lowercase: true, match: EMAIL };
const phone = str(20, { match: PHONE });

const opts = { timestamps: true, versionKey: false };

export const Enquiry = model('Enquiry', new Schema({
  name: str(100, { required: true, minlength: 2 }),
  email,
  phone,
  company: str(150),
  service: str(100, { required: true }),
  budget: str(50),
  timeline: str(50),
  message: str(5000, { required: true, minlength: 20 }),
}, opts));

export const Application = model('Application', new Schema({
  job: str(100, { required: true }),
  name: str(100, { required: true, minlength: 2 }),
  email,
  phone: { ...phone, required: true },
  portfolio: str(500),
  note: str(5000),
  resume: str(255, { required: true }),
}, opts));

export const Estimate = model('Estimate', new Schema({
  email,
  // Sub-schema needed because a nested key named `type` would be read as the path's type.
  config: new Schema({
    type: str(50),
    scale: str(50),
    features: { type: [str(50)], validate: (v) => v.length <= 50 },
    design: str(50),
    timeline: str(50),
    support: str(50),
  }, { _id: false }),
  total: { type: Number, min: 0, max: 1e10 },
}, opts));

export const Subscriber = model('Subscriber', new Schema({
  email: { ...email, unique: true },
}, opts));
