import mongoose from "mongoose";

const FIRST_NAME = "Seed";
const LAST_NAME = "User";

function getArgument(flag: "-e" | "-p"): string | undefined {
  const index = process.argv.indexOf(flag);
  const value = index === -1 ? undefined : process.argv[index + 1];

  return value?.trim() || undefined;
}

const email = getArgument("-e");
const password = getArgument("-p");

if (!email || !password) {
  console.error("Usage: npx tsx src/seeds/seedUser.ts -e <email> -p <password>");
  process.exitCode = 1;
} else {
  try {
    await import("../src/clients/mongooseClient.js");
    const { userModel } = await import("../src/models/userModel.js");
    const existingUser = await userModel.findOne({ email });

    if (existingUser) {
      existingUser.firstName = FIRST_NAME;
      existingUser.lastName = LAST_NAME;
      existingUser.password = password;
      await existingUser.save();
      console.log(`User updated: ${existingUser.email}`);
    } else {
      const user = await userModel.create({
        firstName: FIRST_NAME,
        lastName: LAST_NAME,
        email,
        password,
      });
      console.log(`User created: ${user.email}`);
    }
  } catch (error) {
    console.error("Failed to seed user:", error);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}
