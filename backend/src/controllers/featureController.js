import FeatureRequest from "../models/FeatureRequest.js";

/**
 * USER: Create Feature Request
 * Business Rule:
 * ❌ Duplicate titles are NOT allowed
 */
export const createFeatureRequest = async (req, res) => {
  try {
    const { title, description } = req.body;

    if (!title || !description) {
      return res.status(400).json({
        message: "Title and description are required",
      });
    }

    // 🔥 CRITICAL DUPLICATE CHECK (Backend enforced)
    const existingRequest = await FeatureRequest.findOne({ title });

    if (existingRequest) {
      return res.status(400).json({
        message: "Feature request with this title already exists",
      });
    }

    const newRequest = await FeatureRequest.create({
      title,
      description,
      createdBy: req.user.id,
    });

    res.status(201).json(newRequest);
  } catch (err) {
    console.error(err);
    res.status(500).json({
      message: "Failed to create feature request",
    });
  }
};

export const getMyRequests = async (req, res) => {
  try {
    const requests = await FeatureRequest.find({
      createdBy: req.user.id,
    }).sort({ createdAt: -1 });

    res.json(requests);
  } catch (err) {
    res.status(500).json({
      message: "Failed to fetch user requests",
    });
  }
};

export const getAllRequests = async (req, res) => {
  try {
    const requests = await FeatureRequest.find()
      .populate("createdBy", "email role")
      .sort({ createdAt: -1 });

    res.json(requests);
  } catch (err) {
    res.status(500).json({
      message: "Failed to fetch all requests",
    });
  }
};
