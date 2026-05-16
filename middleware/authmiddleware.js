import jwt from "jsonwebtoken";

 export const authMiddleware = (req, res, next) => {
  try {

    // token header se lena
    const token = req.headers.authorization;

    if (!token) {
      return res.json({
        message: "Token not provided"
      });
    }

    // Bearer token remove karna
    const actualToken = token.split(" ")[1];

    // verify token
    const decoded = jwt.verify(actualToken, "fsa76sdf7");

    // user data request me store karna
    req.user = decoded;

    next();

  } catch (error) {
    return res.json({
      message: "Invalid Token"
    });
  }
};

export default authMiddleware;