/**
 * Jest Setup - Orion CV Test Environment
 * Compatible with Next.js + Jest 30 + RTL
 */

require('@testing-library/jest-dom')

// Optional: improve error stack traces readability
const { toHaveTextContent, toBeInTheDocument } = require('@testing-library/jest-dom/matchers')

// Extend expect safely (prevents duplicate extension errors)
if (!expect.extend.__isOrionExtended) {
  expect.extend({
    toHaveTextContent,
    toBeInTheDocument,
  })

  expect.extend.__isOrionExtended = true
}
