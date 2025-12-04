## React-native app POC

![demo.jpeg](demo.jpeg)

### This POC was built with react-native & typescript
React-native core was selected over Expo to have control over native modules, build process and to keep permission list minimal and app size low; Tradeoff: more time-consuming to set up OTA and CI/CD;

### Folder structure
- components: presentational components, no business logic besides formatting and press handlers
- hooks: hooks containing logic for the UI layer
- navigation: navigation stacks and actual screens (containers). Handles navigation hierarchy, API calls, local state management, navigation params, and deep linking. Usually merge navigation with screens because they are tightly coupled via param types and hierarchy
- services: API clients, remote config fetcher, analytics, and other 3rd party integrations. No state management here
- providers: global state management and services, including remote configs, analytics, auth, theme, localization, and functionality used across screens
- utils: helper functions

Provided that the app is built by one app team, this structure is enough and can be extended with auth, global state management, offline support, and third parties sdk

When we scale to multiple teams, we can consider moving to a feature-based folder structure and modularizing the code to enable parallel development at high velocity.

### State Management
- react query: used for API calls. Pros: possibilities for extending API logic (caching, reloading, refreshing, error handling) without boilerplate and a popular choice in 2025. Cons: extra dependency and might be deprecated in 2–3 years
- context api: used for remote configs, analytics, and similar. Pros: 1. unified way of managing global state. 2. possibilities for adding: error handling, auth, theme, localization. 3. ease of type-safe dependency injection in the tests without mocks. Cons: extra boilerplate, messy context nesting if hierarchy is not handled properly
- setState: used for screen-level UI state. Pros: saves time short-term, no need to manage global state. Cons: keeping deals locally might not work for more complex navigation with state sharing between screens

### Analytics
- Supports multiple analytics providers
- Environment-based switching (LOCAL in dev, FIREBASE in prod)
- Easily extendable to add Sentry, Amplitude, etc.


# Was tested in the following environment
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

> ./gradlew --version

------------------------------------------------------------
Gradle 9.0.0
------------------------------------------------------------

Build time:    2025-07-31 16:35:12 UTC
Revision:      328772c6bae126949610a8beb59cb227ee580241

Kotlin:        2.2.0
Groovy:        4.0.27
Ant:           Apache Ant(TM) version 1.10.15 compiled on August 25 2024
Launcher JVM:  23.0.1 (Homebrew 23.0.1)
Daemon JVM:    /opt/homebrew/Cellar/openjdk/23.0.1/libexec/openjdk.jdk/Contents/Home (no JDK specified, using current Java home)
OS:            Mac OS X 26.0.1 aarch64
```

## Building the ios app

```sh
# Using npm
yarn install --frozen-lockfile

cd ios

bundle install
bundle exec pod install

cd ..

react-native run-ios
```

## Building the android app

```sh
# Using npm
yarn install --frozen-lockfile

cd android

./gradlew installDebug

cd ..

react-native run-android
```

## How to release this to production


Development:
1.	Implement the API and remote config and the rest of the app screens
2.	Add more tests and/or more sophisticated TS types coverage
3.	Add error handling and logging (Sentry or Bugsnag)
4.	Configure deep linking
5.	Add app icons, themes, localization
6.  Set up eslint, tslint, prettier, and husky pre-commit hooks and CI/CD
7.  Test locally on target platforms, internal and beta channels

Release process
1.	Release with the feature flag OFF
2.	Wait until enough users (>1,000) install the new build or OTA update
3.	Gradually enable the feature flag for 1%, 10%, 50% of new users
4.	Monitor crash rates, performance, and product metrics
5.	Work with a PM to roll out the feature to 100% of users if everything looks good
6.	Roll back the feature flag if major issues arise