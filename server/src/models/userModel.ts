import mongoose from "mongoose";
import bcrypt from "bcrypt";

const userSchema = new mongoose.Schema(
  {
    avatar: {
      type: String,
      trim: true,
      default: function (this: any) {
        const name = encodeURIComponent(this.firstName);
        return `https://ui-avatars.com/api/?name=${name}&background=random`;
      },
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
      enum: ["super_admin", "admin", "user"],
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
    password: { type: String, required: true, minLength: [6, "Password must be at least 6 characters long"] },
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
    /*  parentID: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
      required: [
        function (this: any): boolean {
          return this.age < 18;
        },
        "Parent ID is required for users under 18",
      ],
      validate: {
        validator: function (v: any) {
          return v === null || mongoose.Types.ObjectId.isValid(v);
        },
        message: "parentID must be null or a valid ObjectId",
      },
    }, */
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
  if (!this.isModified("password")) return;
  const hashpwd = await bcrypt.hash(this.password, 12);
  this.password = hashpwd;
});

/* userSchema.pre(['find', 'findOne'], function (this: any) {
  this.find().select('-password');
}); */

userSchema.pre("insertMany", function (docs: any[]) {
  docs.forEach((doc) => {
    bcrypt.hash(doc.password, 12).then((hashpwd) => {
      doc.password = hashpwd;
    });
  });
});

/* mongoose.pluralize((word) => {
  return word + 'es';
}); */
export const userModel = mongoose.model("User", userSchema);
