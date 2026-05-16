import jwt from "jsonwebtoken";

// Generate Token
export const generateToken = (payload) => {
  try {
    const token = jwt.sign(payload, "fsa76sdf7", {
      expiresIn: "1h",
    });

    return token;
  } catch (error) {
    throw new Error(`Error generating token ${error.message}`);
  }
};

// Verify Token
export const verifyToken = (token) => {
  try {
    const decoded = jwt.verify(token, "fsa76sdf7");
    return decoded;
  } catch (error) {
    throw new Error("Invalid or expired token");
  }
};