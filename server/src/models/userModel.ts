import mongoose from "mongoose";
import bcrypt from "bcrypt";

const subscriptions = ["guest", "free", "basic", "plus", "pro"] as const;
export type SubscriptionTypes = (typeof subscriptions)[number];

const userSchema = new mongoose.Schema(
  {
    avatar: {
      type: String,
      trim: true,
      default: null,
    },
    firstName: {
      type: String,
      required: true,
      minLength: [2, "First Name must be at least 2 characters long"],
      trim: true,
    },
    lastName: { type: String, trim: true },
    // age: {
    //   type: Number,
    //   required: true,
    //   min: [1, 'Age must be at least 1']
    // },
    email: {
      type: String,
      required: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/, "Please provide a valid email address"],
      unique: true,
      lowercase: true,
      trim: true,
    },
    role: {
      type: String,
      enum: ["owner", "admin", "manager", "user"],
      default: "user",
      validate: {
        validator: function (v: string) {
          if (v !== "user") {
            return false;
          }
          return true;
        },
        message: "Invalid role for this email",
      },
    },
    password: {
      type: String,
      default: null,
      validate: {
        validator: function (v: string | null) {
          if (v === null) return true; // Accept null
          return v.length >= 6;
        },
        message: "Password must be at least 6 characters long or null",
      },
    },
    hobbies: { type: [String] },
    oauth: {
      googleId: {
        type: String,
        default: null,
      },
      githubId: {
        type: String,
        default: null,
      },
    },
    accountStatus: {
      type: String,
      enum: ["active", "deleted", "suspended", "deactivated"],
      default: "active",
    },
    plan: {
      type: String,
      enum: subscriptions,
      default: "free",
    },
    subscriptionId: {
      type: String,
      default: null,
    },
  },
  {
    timestamps: true,
    strict: "throw",
    optimisticConcurrency: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
    virtuals: {
      isAdult: {
        get(this: any) {
          return this.age >= 18;
        },
      },
    },
    methods: {
      async comparePassword(this: any, userPassword: string): Promise<boolean> {
        return await bcrypt.compare(userPassword, this.password);
      },
    },
    statics: {
      async findByEmail(this: any, email: string): Promise<any> {
        const user = await this.findOne({ email });
        if (!user) return null;
        return user;
      },
    },
    //  versionKey: true
  },
);

userSchema.virtual("fullName").get(function (this: any) {
  return `${this.firstName} ${this.lastName}`;
});

userSchema.methods.getSummary = function getSummary(this: any, ...args: any[]): string | undefined {
  if (args.includes("age")) {
    return `Age: ${this.age}`;
  }
  if (args.includes("email")) {
    return `Email: ${this.email}`;
  }
};

// userSchema.statics.abc = function abc() {}

userSchema.pre("save", async function (this: any) {
  if (!this.isModified("password") || !this.password) return;
  const hashpwd = await bcrypt.hash(this.password, 12);
  this.password = hashpwd;
});

/* userSchema.pre(['find', 'findOne'], function (this: any) {
  this.find().select('-password');
}); */

userSchema.pre("insertMany", function (docs: any[]) {
  docs.forEach((doc) => {
    if (doc.password) {
      bcrypt.hash(doc.password, 12).then((hashpwd) => {
        doc.password = hashpwd;
      });
    }
  });
});

/* mongoose.pluralize((word) => {
  return word + 'es';
}); */
export const userModel = mongoose.model("User", userSchema);
