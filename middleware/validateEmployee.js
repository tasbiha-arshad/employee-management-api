module.exports = (req, res, next) => {
  const {
    fullName,
    email,
    phoneNumber,
    department,
    designation,
    joiningDate,
  } = req.body;

  if (
    !fullName ||
    !email ||
    !phoneNumber ||
    !department ||
    !designation ||
    !joiningDate
  ) {
    return res.status(400).json({
      message: "All fields are required",
    });
  }

  const emailRegex = /^\S+@\S+\.\S+$/;

  if (!emailRegex.test(email)) {
    return res.status(400).json({
      message: "Invalid email format",
    });
  }

  if (!/^[0-9]{10}$/.test(phoneNumber)) {
    return res.status(400).json({
      message: "Phone number must contain exactly 10 digits",
    });
  }

  next();
};