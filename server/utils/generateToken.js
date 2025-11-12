import jwt from "jsonwebtoken";

const generateToken = (user, message, statusCode, res) => {
  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
    expiresIn: "30d",
  });
  // * i will later watch-- todo
  // const options = {
  //   httpOnly: true,

  // }

  return res
    .status(statusCode)
    .cookie("token", token)
    .json({
      success: true,
      message,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
      },
    });
};

export default generateToken;
