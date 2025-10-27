exports.adminDashboard = (req, res) => {
    res.json({ message: `Welcome Admin ${req.user.id}` });
};

exports.moderatorPanel = (req, res) => {
    res.json({ message: `Welcome Moderator ${req.user.id}` });
};

exports.userProfile = (req, res) => {
    res.json({ message: `Welcome User ${req.user.id}` });
};
