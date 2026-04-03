import mongoose from 'mongoose';
import { Hash } from '../utils/hash.js';
import bcrypt from 'bcrypt';

/* interface IUser {
  firstName: string;
  lastName?: string;
  age: number;
  email: string;
  role?: 'admin' | 'user';
  password: string;
  parentID?: mongoose.Types.ObjectId | null;
}

interface IUserVirtuals {
  isAdult: boolean;
  fullName: string;
}
 */

const userSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: true,
      minLength: [2, 'First Name must be at least 2 characters long'],
      trim: true
    },
    lastName: { type: String, minLength: [1, 'Last Name must be at least 1 character long'], trim: true },
    age: {
      type: Number,
      required: true,
      min: [1, 'Age must be at least 1']
    },
    email: {
      type: String,
      required: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/, 'Please provide a valid email address'],
      unique: true,
      lowercase: true,
      trim: true
    },
    role: {
      type: String,
      enum: ['super_admin', 'admin', 'user'],
      default: 'user',
      validate: {
        validator: function (v: string) {
          if (v === 'admin' || v === 'super_admin') {
            return false;
          }
          return true;
        },
        message: 'Invalid role for this email'
      }
    },
    hobbies: { type: [String] },
    password: { type: String, required: true, minLength: [6, 'Password must be at least 6 characters long'] },
    parentID: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
      required: [
        function (this: any): boolean {
          return this.age < 18;
        },
        'Parent ID is required for users under 18'
      ],
      validate: {
        validator: function (v: any) {
          return v === null || mongoose.Types.ObjectId.isValid(v);
        },
        message: 'parentID must be null or a valid ObjectId'
      }
    }
  },
  {
    timestamps: true,
    strict: 'throw',
    optimisticConcurrency: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
    virtuals: {
      isAdult: {
        get(this: any) {
          return this.age >= 18;
        }
      }
    },
    methods: {
      async validateParentID(this: any): Promise<void> {
        if (this.parentID) {
          const parent = await mongoose.model('User').findById(this.parentID);
          if (!parent) {
            throw new Error('Parent user not found');
          }
          if (parent.age < 50) {
            throw new Error('Parent user must be an adult');
          }
        }
      }
    },
    statics: {
      async findByEmail(this: any, email: string): Promise<any> {
        const user = await this.findOne({ email });
        if (!user) return 'no user found';
        return user;
      }
    }
    //  versionKey: true
  }
);

userSchema.virtual('fullName').get(function (this: any) {
  return `${this.firstName} ${this.lastName}`;
});

userSchema.methods.getSummary = function getSummary(this: any, ...args: any[]): string | undefined {
  if (args.includes('age')) {
    return `Age: ${this.age}`;
  }
  if (args.includes('email')) {
    return `Email: ${this.email}`;
  }
};

// userSchema.statics.abc = function abc() {}

userSchema.pre('save', async function (this: any) {
  if (!this.isModified('password')) return;
  const hashpwd = await bcrypt.hash(this.password, 12);
  this.password = hashpwd;
});

userSchema.methods.comparePassword = async function (this: any, candidatePassword: string): Promise<boolean> {
  return await bcrypt.compare(candidatePassword, this.password);
};

/* userSchema.pre(['find', 'findOne'], function (this: any) {
  this.find().select('-password');
}); */

userSchema.pre('insertMany', function (docs: any[]) {
  docs.forEach((doc) => {
    doc.password = Hash.hashHasher(doc.password);
  });
});

/* mongoose.pluralize((word) => {
  return word + 'es';
}); */
export const userModel = mongoose.model('User', userSchema);
