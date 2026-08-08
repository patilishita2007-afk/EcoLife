const EcoActivity = require("../models/EcoActivity");

// Add Eco Activity
const addActivity = async (req, res) => {
    try {
        const {
            activity,
            category,
            description
        } = req.body;

        if (!activity || !category) {
            return res.status(400).json({
                message: "Activity and category are required"
            });
        }

        // Automatic points
        const activityPoints = {
            "Used bicycle instead of car": 10,
            "Switched off unnecessary lights": 5,
            "Used public transport": 8,
            "Saved water": 6,
            "Recycled waste": 7,
            "Planted a tree": 15,
            "Used reusable bottle": 4,
            "Avoided plastic": 5
        };

        // Environmental impact
        const activityImpact = {
            "Used bicycle instead of car": {
                co2Saved: 2.5
            },

            "Switched off unnecessary lights": {
                energySaved: 0.5
            },

            "Used public transport": {
                co2Saved: 1.5
            },

            "Saved water": {
                waterSaved: 20
            },

            "Recycled waste": {
                wasteReduced: 1
            },

            "Planted a tree": {
                co2Saved: 21
            },

            "Used reusable bottle": {
                wasteReduced: 0.2
            },

            "Avoided plastic": {
                wasteReduced: 0.5
            }
        };

        const points = activityPoints[activity] || 2;

        const impact = activityImpact[activity] || {};

        const newActivity = await EcoActivity.create({
            user: req.user.id,
            activity,
            category,
            points,
            description,
            impact
        });

        res.status(201).json({
            message: "Eco activity added successfully",
            activity: newActivity
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to add eco activity",
            error: error.message
        });
    }
};


// Get user's activities
const getMyActivities = async (req, res) => {
    try {
        const activities = await EcoActivity.find({
            user: req.user.id
        }).sort({ createdAt: -1 });

        res.json({
            count: activities.length,
            activities
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch activities",
            error: error.message
        });
    }
};


// Export functions
module.exports = {
    addActivity,
    getMyActivities
};