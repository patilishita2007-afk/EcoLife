const EcoActivity = require("../models/EcoActivity");

const getDashboard = async (req, res) => {
    try {
        const activities = await EcoActivity.find({
            user: req.user.id
        });

        const totalActivities = activities.length;

        const totalPoints = activities.reduce(
            (sum, activity) => sum + activity.points,
            0
        );

        const categoryCounts = {
            transport: 0,
            energy: 0,
            water: 0,
            waste: 0,
            food: 0,
            other: 0
        };

        activities.forEach((activity) => {
            if (categoryCounts[activity.category] !== undefined) {
                categoryCounts[activity.category]++;
            }
        });

        res.json({
            message: "Dashboard data fetched successfully",

            dashboard: {
                totalActivities,
                totalPoints,
                categoryCounts
            }
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch dashboard data",
            error: error.message
        });
    }
};

module.exports = {
    getDashboard
};