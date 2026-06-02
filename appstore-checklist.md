# App Store Submission Checklist — 2026

Don't waste a week on rejected submissions. Check everything before you submit.

## Before First Submission

### Build Environment
- [ ] Xcode 26 installed (required since April 28, 2026)
- [ ] iOS 26 SDK included in build
- [ ] Minimum deployment target set (iOS 16+ recommended)
- [ ] Both Debug and Release schemes build without errors

### App Store Connect Setup
- [ ] App record created in App Store Connect
- [ ] Bundle ID matches `capacitor.config.ts` appId
- [ ] App name, subtitle, and description filled
- [ ] Privacy policy URL live and accessible
- [ ] Support URL live and accessible
- [ ] App category selected

### Screenshots (will reject without these)
- [ ] iPhone 6.7" screenshots (iPhone 15 Pro Max) — required
- [ ] iPhone 6.1" screenshots (iPhone 15 Pro) — required
- [ ] iPad Pro 12.9" screenshots — required IF iPad support enabled
  - Disable iPad if you don't want to support it: Xcode → Target → General → Deployment Info → uncheck iPad

### Privacy & Compliance
- [ ] Privacy disclosures match actual SDK data collection
- [ ] App Tracking Transparency prompt added (if using analytics)
- [ ] Export compliance information filled (usually "No" for encryption)
- [ ] All third-party SDK privacy manifests included

### Review Notes
- [ ] Demo credentials provided (if app has login)
- [ ] Demo credentials actually work during review period
- [ ] Contact info for reviewer filled
- [ ] Notes explaining any non-obvious features

### Pricing
- [ ] In-app purchase prices match App Store listing exactly
- [ ] No pricing discrepancy between app and store ($1 diff = auto-reject)
- [ ] Free/paid status correct

## Android (Google Play)

### Build
- [ ] Release APK or AAB signed with release key
- [ ] ProGuard/R8 configured (minification)
- [ ] Version code incremented from previous release

### Play Console
- [ ] App listing complete (title, description, screenshots)
- [ ] Content rating questionnaire completed
- [ ] Privacy policy URL added
- [ ] Target audience and content selected
- [ ] Data safety section filled accurately

## Submission Tips

1. **Submit on Monday.** Reviews typically complete by Wednesday.
   Friday submissions sit until the following week.
2. **Don't change native code via OTA.** App Store limits OTA to JS/assets.
   Native plugin changes need a new store submission.
3. **First review takes longer.** Expect 1-3 days for new apps.
   Updates usually review in 24 hours.
4. **If rejected, read the reason carefully.** Most rejections are metadata
   issues (missing screenshots, wrong privacy info), not code issues.
   Fix the specific item and resubmit. Don't change unrelated things.
