## How the app is built

![demo.jpeg](demo.jpeg)

React-native core was selected over Expo to have control over native modules, build process and to keep permission list minimal and app size low; Tradeoff: more time-consuming to set up OTA and CI/CD;

### Folder structure
- **components**: - presentational components, no business logic besides formatting and press handlers
- **hooks**: - Hooks containing logic for UI layer 
- **navigation**: - Navigation stacks and actual screens (containers). Handles navigation hierarchy, API calls, local state management, navigation params and deep linking; Decided to merge because they are usually tightly coupled via params types and hierarchy
- **services**: - API clients, remote config fetcher, analytics, other 3rd party integrations. No state management here
- **providers**: - Global state management and services, including remote configs, analytics, auth, theme, localization and functionality used across screens
- **utils**: - helper functions

This approach separates concepts, making it easier to test each level and add/remove modules without costly refactoring;

Provided that the app is built by one app team, this structure is enough and can be extended with auth, global state management, offline support and third parties;

When we scale to multiple teams, we can consider moving to feature-based folder structure and modularize the app to enable parallel development at high velocity;

### State Management
- **react query**: used for API calls. Pros: possabilities for extending API logic (caching, reloading, refreshing, error handing) without bioplate and a popular choice in 2025; Cons: extra dependency and might be deprecated in 2-3 years
- **context api**: used for remote configs, analytics and similar. Pros: 1. unifed way of managing global state. 2. possabilities for adding: error handing, auth, theme, localization; 3. Ease of type-safe dependency injection in the tests without mocks. Cons: extra boilerplate, messy context nesting if hierarchy is not handled properly
- **useState**: used for screen-level UI state. Pros: saves time short term, no need to manage global state. Cons: keeping deals locally might not work for more complex navigation with state sharing between screens

### Analytics
- Supports multiple analytics providers
- Environment-based switching (LOCAL in dev, FIREBASE in prod)
- Easily extendable to add Sentry, Amplitude, etc.


# My environment
```
> node --version
v20.19.5

> yarn --version
1.22.22

> xcodebuild -version
Xcode 26.1.1
Build version 17B100

> bundler --version
Bundler version 1.17.2

> sw_vers
ProductName:            macOS
ProductVersion:         26.0.1
BuildVersion:           25A362

```

## Building the ios app

```sh
# Using npm
yarn install --frozen-lockfile

cd ios

budle install
bundle exec pod install

cd ..

react-native run-ios
```

## Building the android app
Warning: hasn't been tested properly due to limited time;

```sh
# Using npm
yarn install --frozen-lockfile

cd android

./gradlew installDebug

cd ..

react-native run-android
```

## How to release this to production

### Development:
1. Implement real api and remote config and the rest of the app screens
2. Add more test or/and more sophisticated ts types coverage
3. Add Error handling and logging (Sentry or Bugsnag)
4. Configure Deep linking
5. add real App icons, themes, localization 

### Release process
1. Release with the feature flag OFF
2. Wait until enough users (>1,000) install the new build or OTA update
3. Gradually enable the feature flag for 1, 10, 50% of new users
4. Monitor crash rates, performance and product metrics
5. Work with a PM to roll out the feature to 100% of users if everything looks good
6. Rollback the feature flag if major issues arise