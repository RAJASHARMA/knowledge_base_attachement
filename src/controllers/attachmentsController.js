const attachmentService = require("../services/attachmentService");

const createAttachment = async (req, res) => {
  try {
    const { filename, filepath, article_id } = req.body;
    const user_id = req.user.id;

    if (!filename || !filepath || !article_id) {
      return res.status(400).json({
        success: false,
        message: "Filename, filepath, and article_id are required",
      });
    }

    const attachment = await attachmentService.createAttachment({
      user_id,
      filename,
      filepath,
      article_id,
    });

    return res.status(201).json({
      success: true,
      message: "Attachment created successfully",
      data: attachment,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Error creating attachment: " + error.message,
      data: error,
    });
  }
};

module.exports = {
  createAttachment,
};
