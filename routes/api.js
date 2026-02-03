const express = require('express');
const router = express.Router();
const profileData = require('../data/profile.json');

router.get('/bio', (req, res) => {
  res.json(profileData.bio);
});

router.get('/skills', (req, res) => {
  res.json(profileData.skills);
});

router.get('/current-sprint', (req, res) => {
  res.json(profileData.currentSprint);
});

module.exports = router;