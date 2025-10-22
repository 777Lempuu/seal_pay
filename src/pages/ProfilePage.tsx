import { User, Mail, Phone, MapPin, Calendar, Edit2, Shield, CreditCard } from 'lucide-react';
import { TribalPattern } from '../components/TribalPattern';
import { useState } from 'react';

export const ProfilePage = () => {
  const [isEditing, setIsEditing] = useState(false);

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Profile</h2>
          <p className="text-sm text-gray-500">Manage your personal information</p>
        </div>
        <button
          onClick={() => setIsEditing(!isEditing)}
          className="flex items-center gap-2 px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors"
        >
          <Edit2 className="w-4 h-4" />
          {isEditing ? 'Save' : 'Edit Profile'}
        </button>
      </div>

      <div className="bg-gradient-to-br from-teal-600 to-teal-700 rounded-2xl p-6 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-48 h-48">
          <TribalPattern className="w-full h-full text-white opacity-10" />
        </div>
        <div className="relative flex items-center gap-6">
          <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center">
            <User className="w-12 h-12 text-teal-700" />
          </div>
          <div>
            <h3 className="text-2xl font-bold mb-1">Alex Morgan</h3>
            <p className="text-teal-100 mb-2">Citizen ID: SL-2024-789456</p>
            <div className="flex items-center gap-2">
              <span className="bg-green-500 text-white text-xs px-2 py-1 rounded-full">Verified</span>
              <span className="bg-white bg-opacity-20 text-white text-xs px-2 py-1 rounded-full">Active</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Personal Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="flex items-center gap-2 text-sm text-gray-600 mb-2">
              <Mail className="w-4 h-4" />
              Email Address
            </label>
            <input
              type="email"
              disabled={!isEditing}
              defaultValue="alex.morgan@sealmail.gov"
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent disabled:bg-gray-50 disabled:text-gray-600"
            />
          </div>

          <div>
            <label className="flex items-center gap-2 text-sm text-gray-600 mb-2">
              <Phone className="w-4 h-4" />
              Phone Number
            </label>
            <input
              type="tel"
              disabled={!isEditing}
              defaultValue="+1 (555) 123-4567"
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent disabled:bg-gray-50 disabled:text-gray-600"
            />
          </div>

          <div>
            <label className="flex items-center gap-2 text-sm text-gray-600 mb-2">
              <Calendar className="w-4 h-4" />
              Date of Birth
            </label>
            <input
              type="date"
              disabled={!isEditing}
              defaultValue="1990-05-15"
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent disabled:bg-gray-50 disabled:text-gray-600"
            />
          </div>

          <div>
            <label className="flex items-center gap-2 text-sm text-gray-600 mb-2">
              <MapPin className="w-4 h-4" />
              City
            </label>
            <input
              type="text"
              disabled={!isEditing}
              defaultValue="Seal City"
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent disabled:bg-gray-50 disabled:text-gray-600"
            />
          </div>

          <div className="md:col-span-2">
            <label className="flex items-center gap-2 text-sm text-gray-600 mb-2">
              <MapPin className="w-4 h-4" />
              Address
            </label>
            <input
              type="text"
              disabled={!isEditing}
              defaultValue="123 Ocean Drive, Seal City, SC 12345"
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent disabled:bg-gray-50 disabled:text-gray-600"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Shield className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Security</h3>
              <p className="text-xs text-gray-500">Manage security settings</p>
            </div>
          </div>
          <div className="space-y-3">
            <button className="w-full text-left px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors">
              <p className="text-sm font-medium text-gray-900">Change Password</p>
              <p className="text-xs text-gray-500">Last changed 30 days ago</p>
            </button>
            <button className="w-full text-left px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors">
              <p className="text-sm font-medium text-gray-900">Two-Factor Authentication</p>
              <p className="text-xs text-green-600">Enabled</p>
            </button>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <CreditCard className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Payment Methods</h3>
              <p className="text-xs text-gray-500">Manage linked accounts</p>
            </div>
          </div>
          <div className="space-y-3">
            <div className="px-4 py-3 bg-gray-50 rounded-lg">
              <p className="text-sm font-medium text-gray-900">Bank Account</p>
              <p className="text-xs text-gray-500">**** **** **** 4567</p>
            </div>
            <button className="w-full text-center px-4 py-3 border-2 border-dashed border-gray-200 hover:border-teal-500 rounded-lg transition-colors text-sm text-teal-600 font-medium">
              + Add Payment Method
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
