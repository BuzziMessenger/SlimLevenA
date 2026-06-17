
import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  settings: {
    dashboardWidgets: [String],
    integrations: {
      tuya: { connected: Boolean, enabled: Boolean, credentials: Object },
      icsee: { connected: Boolean, enabled: Boolean, credentials: Object },
    }
  }
});

export const User = mongoose.models.User || mongoose.model('User', UserSchema);
