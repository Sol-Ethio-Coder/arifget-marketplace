const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const Freelancer = require('./models/Freelancer');
const { categories, freelancers: sample } = require('./data');

const app = express();
app.use(cors());
app.use(express.json());

// ---- Database (optional). Falls back to built-in sample data. ----
let connecting = null;
async function useDb() {
  if (!process.env.MONGODB_URI) return false;
  if (mongoose.connection.readyState === 1) return true;
  if (!connecting) {
    connecting = mongoose
      .connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 5000 })
      .then(async () => {
        if ((await Freelancer.countDocuments()) === 0) await Freelancer.insertMany(sample);
        return true;
      })
      .catch((err) => {
        console.error('MongoDB connection failed, using sample data:', err.message);
        connecting = null;
        return false;
      });
  }
  return connecting;
}

async function allFreelancers() {
  const list = (await useDb()) ? await Freelancer.find().lean() : sample;
  // make sure every freelancer has a photo, even older database records
  return list.map((f) => ({ ...f, photo: f.photo || `/images/freelancers/${f.slug}.svg` }));
}

// ---- Routes ----
app.get('/api/health', async (_req, res) => {
  res.json({ ok: true, database: (await useDb()) ? 'mongodb' : 'sample-data' });
});

app.get('/api/categories', (_req, res) => res.json(categories));

app.get('/api/freelancers', async (req, res) => {
  const q = (req.query.search || '').toString().trim().toLowerCase();
  const category = (req.query.category || '').toString();
  let list = await allFreelancers();
  if (category) list = list.filter((f) => f.category === category);
  if (q) {
    list = list.filter((f) =>
      [f.name, f.title, f.location, f.bio, ...f.skills].join(' ').toLowerCase().includes(q)
    );
  }
  res.json(list);
});

app.get('/api/freelancers/:slug', async (req, res) => {
  const list = await allFreelancers();
  const found = list.find((f) => f.slug === req.params.slug);
  if (!found) return res.status(404).json({ message: 'Freelancer not found' });
  res.json(found);
});

module.exports = app;
