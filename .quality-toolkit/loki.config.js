/** @type {import('loki').Configuration} */
module.exports = {
  // Configuration for Loki visual regression testing
  // See: https://loki.js.org/configuration

  // Test runner
  test: {
    // Test files to include
    include: ['**/*.stories.tsx', '**/*.stories.ts'],
    // Exclude files
    exclude: ['**/node_modules/**', '**/.next/**', '**/dist/**'],

    // Test options
    testMatch: '**/*.stories.tsx',
    testPathIgnorePatterns: ['node_modules', '.next', 'dist'],
  },

  // Chrome launch options
  chromeLaunchOptions: {
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--disable-dev-shm-usage',
      '--disable-gpu',
      '--window-size=1920,1080',
    ],
    headless: true,
  },

  // Viewport configurations
  viewports: [
    {
      name: 'mobile',
      width: 375,
      height: 667,
      deviceScaleFactor: 2,
      isMobile: true,
      hasTouch: true,
    },
    {
      name: 'tablet',
      width: 768,
      height: 1024,
      deviceScaleFactor: 2,
      isMobile: true,
      hasTouch: true,
    },
    {
      name: 'desktop',
      width: 1440,
      height: 900,
      deviceScaleFactor: 1,
      isMobile: false,
      hasTouch: false,
    },
    {
      name: 'desktop-large',
      width: 1920,
      height: 1080,
      deviceScaleFactor: 1,
      isMobile: false,
      hasTouch: false,
    },
  ],

  // Threshold for pixel difference (0-1)
  threshold: 0.05,

  // Ignore alpha channel
  ignoreAlpha: false,

  // Ignore antialiasing
  ignoreAntialiasing: false,

  // Diff options
  diff: {
    // Color of the diff
    color: 'red',
    // Opacity of the diff
    opacity: 0.3,
    // Threshold for pixel difference
    threshold: 0.05,
  },

  // Output directory
  outputDir: '.loki',

  // Reference directory
  referenceDir: '.loki/reference',

  // Difference directory
  differenceDir: '.loki/difference',

  // Test command
  testCommand: 'npm run test:storybook',

  // CI configuration
  ci: {
    // Fail on new differences
    failOnDifference: true,
    // Fail on new test files
    failOnNew: true,
    // Fail on missing reference
    failOnMissing: true,
    // Update reference images
    updateReference: false,
    // Concurrency
    concurrency: 4,
    // Retry failed tests
    retries: 2,
  },

  // Storybook configuration
  storybook: {
    // Storybook URL
    url: 'http://localhost:6006',
    // Storybook config directory
    configDir: '.storybook',
    // Build command
    buildCommand: 'npm run build-storybook',
    // Static directory
    staticDir: 'storybook-static',
  },

  // Snapshot configuration
  snapshot: {
    // Wait for animations to complete
    waitForAnimations: true,
    // Wait time after load
    waitFor: 500,
    // Hide scrollbars
    hideScrollbars: true,
    // Hide caret
    hideCaret: true,
    // Disable animations
    disableAnimations: true,
  },

  // Reporting
  report: {
    // Generate HTML report
    html: true,
    // Report directory
    dir: '.loki/report',
    // Include passed tests
    includePassed: true,
  },

  // Ignore regions
  ignoreRegions: [
    // Ignore dynamic content like timestamps
    { selector: '[data-testid="timestamp"]' },
    // Ignore dynamic content like random IDs
    { selector: '[data-testid="dynamic-id"]' },
  ],

  // Mask regions
  maskRegions: [
    // Mask dynamic content
    { selector: '[data-testid="dynamic-content"]' },
    // Mask user avatars
    { selector: '[data-testid="avatar"]' },
  },

  // Before screenshot hook
  beforeScreenshot: async (page) => {
    // Wait for fonts to load
    await page.evaluate(() => document.fonts.ready);
    // Wait for images to load
    await page.evaluate(() => {
      const images = Array.from(document.images);
      return Promise.all(images.map(img => {
        if (img.complete) return Promise.resolve();
        return new Promise(resolve => {
          img.onload = resolve;
          img.onerror = resolve;
        }));
      });
    // Disable animations
    await page.addStyleTag({
      content: `
        *, *::before, *::after {
          animation-duration: 0s !important;
          animation-delay: 0s !important;
          transition-duration: 0s !important;
          transition-delay: 0s !important;
        }
      `,
    });
  },

  // After screenshot hook
  afterScreenshot: async (page) => {
    // Cleanup if needed
  },
};