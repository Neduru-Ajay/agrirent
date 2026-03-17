const mongoose = require('mongoose');
const User = require('./models/User');
require('dotenv').config();

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    const user = await User.findOne();
    require('fs').writeFileSync('user.json', JSON.stringify(user));
    process.exit(0);
    process.exit(0);
  })
  .catch(err => {
    console.error(err);
    process.exit(1);
  });
