const User = require('../backend/models/User');

async function makeAdmin(email) {
  try {
    const user = await User.findOne({ where: { email } });
    if (user) {
      user.role = 'admin';
      await user.save();
      console.log(`User ${email} is now an admin.`);
    } else {
      console.log(`User ${email} not found.`);
    }
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

makeAdmin('simonadel@gmail.com');
