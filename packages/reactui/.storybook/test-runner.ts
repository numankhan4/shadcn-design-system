import type { TestRunnerConfig } from '@storybook/test-runner';
import { getStoryContext } from '@storybook/test-runner';
import { toMatchImageSnapshot } from 'jest-image-snapshot';

// Extend Jest matchers for visual regression testing
const customSnapshotsDir = `${process.cwd()}/__snapshots__`;

const config: TestRunnerConfig = {
  setup() {
    // Add custom matchers for image snapshots
    expect.extend({ toMatchImageSnapshot });
  },
  
  async preVisit(page, context) {
    // Wait for fonts to load to prevent flaky tests
    await page.waitForLoadState('networkidle');
    
    // Wait for any animations to complete
    await page.waitForTimeout(500);
  },
  
  async postVisit(page, context) {
    // Get the story context to access parameters
    const storyContext = await getStoryContext(page, context);
    
    // Skip visual tests if disabled for this story
    if (storyContext.parameters?.visualTest?.disable) {
      return;
    }
    
    // Get custom viewport configuration
    const viewport = storyContext.parameters?.visualTest?.viewport || {
      width: 1280,
      height: 720,
    };
    
    // Set viewport size
    await page.setViewportSize(viewport);
    
    // Wait for any dynamic content
    await page.waitForTimeout(300);
    
    // Take screenshot for visual regression
    const screenshot = await page.screenshot({
      fullPage: storyContext.parameters?.visualTest?.fullPage || false,
      animations: 'disabled', // Disable CSS animations for consistency
    });
    
    // Compare with baseline snapshot
    expect(screenshot).toMatchImageSnapshot({
      customSnapshotsDir,
      customSnapshotIdentifier: context.id,
      failureThreshold: storyContext.parameters?.visualTest?.threshold || 0.01,
      failureThresholdType: 'percent',
      // Store diff images when tests fail
      customDiffDir: `${process.cwd()}/__snapshots__/__diff_output__`,
      // Diff configuration for better visibility
      diffDirection: 'horizontal', // Show side-by-side comparison
      // Blur unchanged areas less for better visibility
      blur: 0.5, // Lower blur (0-1, default is 1)
      // Show more detail in the diff
      comparisonMethod: 'pixelmatch', // More precise pixel comparison
    });
  },
  
  // Tags to include/exclude
  tags: {
    include: [], // Include all stories by default
    exclude: ['skip-test'], // Skip stories with 'skip-test' tag
  },
};

export default config;
