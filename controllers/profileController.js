const Profile = require('../models/profileModel');

function getAllProfiles(req, res) {
    const profiles = Profile.getAllProfiles();

    res.status(200).json(profiles);
}

function getProfileById(req, res) {
    const id = Number(req.params.id);

    const profile = Profile.getProfileById(id);

    if (!profile) {
        return res.status(404).json({
            error: 'Profile not found'
        });
    }

    res.status(200).json(profile);
}

function createProfile(req, res) {
    const newProfile = Profile.createProfile(req.body);

    res.status(201).json(newProfile);
}

function updateProfile(req, res) {
    const id = Number(req.params.id);

    const updatedProfile = Profile.updateProfile(id, req.body);

    if (!updatedProfile) {
        return res.status(404).json({
            error: 'Profile not found'
        });
    }

    res.status(200).json(updatedProfile);
}

function deleteProfile(req, res) {
    const id = Number(req.params.id);

    const deletedProfile = Profile.deleteProfile(id);

    if (!deletedProfile) {
        return res.status(404).json({
            error: 'Profile not found'
        });
    }

    res.status(200).json({
        message: 'Profile deleted successfully',
        profile: deletedProfile
    });
}

module.exports = {
    getAllProfiles,
    getProfileById,
    createProfile,
    updateProfile,
    deleteProfile
};