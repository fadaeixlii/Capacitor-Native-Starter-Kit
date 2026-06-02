---
description: Run pre-submission checklist before uploading to App Store or Google Play. Catches common rejection reasons.
allowed-tools: [Bash, Read]
---

# Pre-Release Checklist

## Steps
1. READ appstore-checklist.md for the full checklist.
2. Verify build environment:
   - Check Xcode version (must be 26+ since April 2026)
   - Check that release scheme builds without errors
3. Verify app metadata:
   - READ capacitor.config.ts for appId and appName
   - Confirm version number is incremented
4. Check for common issues:
   - No console.log statements in production code
   - No localhost URLs in capacitor.config.ts server settings
   - No development-only plugins enabled
5. Remind about screenshots:
   - iPhone 6.7" (required)
   - iPhone 6.1" (required)
   - iPad 12.9" (required if iPad support enabled)
6. Remind about privacy:
   - Privacy policy URL must be live
   - Privacy disclosures must match SDK data collection
7. Print the checklist with pass/fail status for each item.
8. Recommend: "Submit on Monday for fastest review turnaround."
