import { ApiResponse } from '../dtos/apiResponse.js';
import { sessions } from '../middlewares/session.js';
import { userModel } from '../models/user.model.js';
import bcrypt from 'bcrypt';

export class AuthService {
  static async register(userdata) {
    const data = await userModel.create({
      firstName: userdata.Name,
      email: userdata.Email,
      age: userdata.Age,
      password: userdata.Password
    });

    return new ApiResponse(200, true, 'User registered successfully', data);
  }

  static async login(email, password): Promise<ApiResponse> {
    const user = await userModel.findOne({ email });

    if (!user) {
      return new ApiResponse(401, false, 'Invalid email or password', null);
    }

    // const match = await bcrypt.compare(password, user.password);
    const match = await user.comparePassword(password);
    if (!match) {
      return new ApiResponse(401, false, 'Invalid  password', null);
    }

    const cookiedata: { email: string; exp: string } = {
      email: email,
      exp: Math.floor(Date.now() / 1000 + 60 * 5).toString(16)
    };

    // const cookiebase64url = Buffer.from(JSON.stringify(cookiedata)).toString('base64url')
    // ;

    const sessionId = crypto.randomUUID();
    sessions.push({ [sessionId]: cookiedata });

    return new ApiResponse(200, true, 'login successfull', sessionId);
  }

  static async update(userdata): Promise<ApiResponse> {
    /* const data = await userModel.findOneAndUpdate(
      { email: userdata.Email },
      { name: userdata.Name, password: userdata.Password },
      { returnDocument: 'after' }
    ); */

    const user = await userModel.findOne({ email: userdata.email });

    if (!user) return new ApiResponse(404, false, 'User not found', null);

    // user.password = userdata.password;
    user.lastName = userdata.lastName;

    const doc = await user.save();
    return new ApiResponse(200, true, 'User updated successfully', doc);
  }
}
