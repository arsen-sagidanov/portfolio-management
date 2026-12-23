function validateProfile(req, res, next) {
    const {
        name,
        email,
        professionalTitle,
        biography
    } = req.body || {};

    if (
        typeof name !== 'string' ||
        !name.trim() ||
        typeof email !== 'string' ||
        !email.trim() ||
        typeof professionalTitle !== 'string' ||
        !professionalTitle.trim() ||
        typeof biography !== 'string' ||
        !biography.trim()
    ) {
        return res.status(400).json({
            error: 'All profile fields are required'
        });
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        return res.status(400).json({
            error: 'Please provide a valid email address'
        });
    }

    next();
}

module.exports = validateProfile;