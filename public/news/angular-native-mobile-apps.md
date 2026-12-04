# Angular Native brings native iOS and Android apps to Angular

**Angular Native** builds mobile screens from Angular templates. Where an Angular app in a WebView draws a text field as HTML inside an embedded browser, Angular Native hands that field to **Fabric**, React Native’s renderer, so it appears as an iOS or Android control.

The independent project released an Expo starter in September. By December 4, its [native component package](https://www.npmjs.com/package/@ng-native/components) had reached **0.33.0** and was still in alpha. For teams with an Angular app already on the web, the appeal is being able to bring some of that work to mobile without starting over in another framework.

## How Angular Native uses React Native Fabric

In the browser, Angular updates the DOM as data changes. Angular Native plugs in a different renderer. It builds a tree of native elements and passes updates to Fabric, which applies them to the platform’s controls. A `<view>` becomes a `UIView` on iOS or an Android `View`. Text, images, inputs and scrolling use native components where supported.

**Angular manages the screen; Fabric draws it.** Expo and React Native provide the mobile infrastructure around it. If a React Native library ships a React component, Angular Native needs a compatible binding or a separate integration to use that component.

## What carries over from an Angular web app

Ionic and Capacitor let teams bring a web interface to mobile inside a WebView. NativeScript also supports Angular with native controls. Angular Native takes the native-control route using Fabric for rendering and Expo for building and distributing the app.

**Services, data models and validation** can often carry over if they don’t rely on browser APIs. The screen is where the work changes. Angular Material components and DOM libraries are built for the browser, and the [native styling model](https://ng-native.com/guide/architecture) supports a different set of layout and styling tools than CSS.

Angular Router still handles routes and guards, while native stacks and tabs present the screens. Signal Forms can bind to native inputs, and Angular services expose Expo features such as the camera, location and secure storage.

## Try a real screen with Expo

The project’s [wallet example](https://github.com/coralogix/ng-native/tree/main/examples/wallet) is a better place to see how the pieces fit together than the starter alone. The starter is useful for checking that your development setup can render a native screen. With Node.js installed, the [getting-started guide](https://ng-native.com/guide/getting-started) uses these commands:

```sh
npx create-expo-app@latest my-app --template @ng-native/template
cd my-app
npx expo start
```

Expo can open the running app in an iOS simulator or Android emulator. For a physical device, the terminal shows a QR code for opening it in Expo Go. If a feature needs a native module that Expo Go doesn’t include, the guide explains how to make a development build.

Angular Native is at its most useful when there’s already Angular code worth keeping. Try **one screen from the app you actually want to ship**, including the navigation and device feature it needs. That gives you a clearer picture of what carries over and what needs to be built for the phone.

Sources: [Angular Native project](https://github.com/coralogix/ng-native), [release history](https://www.npmjs.com/package/@ng-native/components?activeTab=versions), [architecture](https://ng-native.com/guide/architecture), [getting started](https://ng-native.com/guide/getting-started), [NativeScript Angular](https://github.com/NativeScript/nativescript-angular), and [React Native Fabric](https://reactnative.dev/architecture/fabric-renderer).
