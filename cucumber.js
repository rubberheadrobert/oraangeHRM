module.exports = {
  default: {
    require: ['features/step-definitions/**/*.ts', 'features/support/**/*.ts'], // Step definitions
    requireModule: ['ts-node/register'], // Enable TypeScript
    format: ['progress', 'json:reports/cucumber-report.json'], // Output formats
    paths: ['features/**/*.feature'], // Feature files
    publishQuiet: true, // Disable Cucumber publish banner
  },
};
