let profiles = [
    {
        id: 1,
        name: "Arsen",
        email: "arsen@example.com",
        professionalTitle: "Backend Developer",
        biography: "I am learning Node.js and Express."
    }
];

function getAllProfiles() {
    return profiles;
}

function getProfileById(id) {
    return profiles.find(profile => profile.id === id);
}

function createProfile(profileData) {
    const newProfile = {
    ...profileData,
    id: profiles.length > 0
        ? Math.max(...profiles.map(profile => profile.id)) + 1
        : 1
};

    profiles.push(newProfile);

    return newProfile;
}

function updateProfile(id, updatedData) {
    const profile = getProfileById(id);

    if (!profile) {
        return null;
    }

    Object.assign(profile, updatedData);

    return profile;
}

function deleteProfile(id) {
    const profileIndex = profiles.findIndex(
        profile => profile.id === id
    );

    if (profileIndex === -1) {
        return null;
    }

    const deletedProfile = profiles.splice(profileIndex, 1);

    return deletedProfile[0];
}

module.exports = {
    getAllProfiles,
    getProfileById,
    createProfile,
    updateProfile,
    deleteProfile
};