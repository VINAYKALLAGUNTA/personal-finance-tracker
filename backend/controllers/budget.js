const Budget = require('../models/Budget');

// @desc    Get user budget
// @route   GET /api/budget
// @access  Private
exports.getBudget = async (req, res, next) => {
  try {
    let budget = await Budget.findOne({ user: req.user.id });
    
    if (!budget) {
      budget = { limit: 0 };
    }

    res.status(200).json({
      success: true,
      data: budget
    });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};

// @desc    Upsert user budget (Create or Update)
// @route   POST /api/budget
// @access  Private
exports.setBudget = async (req, res, next) => {
  try {
    const { limit } = req.body;
    
    let budget = await Budget.findOneAndUpdate(
      { user: req.user.id },
      { limit, user: req.user.id },
      { upsert: true, new: true, runValidators: true }
    );

    res.status(200).json({
      success: true,
      data: budget
    });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};
