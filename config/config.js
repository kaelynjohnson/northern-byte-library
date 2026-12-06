const config = {
  port: process.env.PORT || 3000,
  mongoUri: process.env.MONGODB_URI || "mongodb://localhost:27017/Library",
  jwtSecret: process.env.JWT_SECRET || "northern-byte-secret",
};

export default config;