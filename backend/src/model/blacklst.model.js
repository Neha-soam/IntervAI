const mongoose = require("mongoose");
const blacklistSchema = new mongoose.Schema({
  token: {
    type: String,
    required:[ true,'token is required to be added in blacklist'],
  },
  Date: {
    type: Date,
    default: Date.now,
  },
});
const blacklistModel = mongoose.model("blacklist", blacklistSchema);
module.exports = blacklistModel;