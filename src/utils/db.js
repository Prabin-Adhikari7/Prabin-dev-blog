import mongoose from "mongoose";

const connect = async () => {
  if (mongoose.connection.readyState >= 1) return;

  try {
    await mongoose.connect(process.env.MONGO, {
      dbName: "blog", // OPTIONAL but recommended
    });
    console.log("MongoDB connected");
  } catch (error) {
    console.error(error);
    throw new Error("Database connection failed!");
  }
};

export default connect;
