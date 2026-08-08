const mongoose = require("mongoose");

const ecoActivitySchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        activity: {
            type: String,
            required: true,
            trim: true
        },

        category: {
            type: String,
            enum: [
                "transport",
                "energy",
                "water",
                "waste",
                "food",
                "other"
            ],
            required: true
        },

        points: {
            type: Number,
            default: 0,
            min: 0
        },

        description: {
            type: String,
            trim: true
        },

        impact: {
            co2Saved: {
                type: Number,
                default: 0
            },

            energySaved: {
                type: Number,
                default: 0
            },

            waterSaved: {
                type: Number,
                default: 0
            },

            wasteReduced: {
                type: Number,
                default: 0
            }
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("EcoActivity", ecoActivitySchema);