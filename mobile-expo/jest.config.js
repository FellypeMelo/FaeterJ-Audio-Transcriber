module.exports = {
  preset: "jest-expo",
  moduleNameMapper: {
    "expo/src/winter/(.*)": "<rootDir>/node_modules/jest-expo/src/preset/setup.js",
  },
  transformIgnorePatterns: [
    "node_modules/(?!((jest-)?react-native|@react-native(-community)?)|expo(nent)?|@expo(nent)?/.*|@expo-google-fonts/.*|react-navigation|@react-navigation/.*|@unimodules/.*|unimodules|sentry-expo|native-base|react-native-svg)"
  ]
};