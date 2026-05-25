/**
 * @format
 */

import 'react-native';

describe('Settings Circular Dependency', () => {
  beforeEach(() => {
    jest.resetModules();
  });

  it('should not throw due to circular dependency during Platform initialization', () => {
    // Intercept NativePlatformConstantsIOS (which Platform.ios requires during load)
    // to simulate another module requiring Settings during Platform's initialization phase.
    jest.mock('react-native/Libraries/Utilities/NativePlatformConstantsIOS', () => {
      // Accessing Settings while Platform is loading
      require('react-native/Libraries/Settings/Settings.js');
      return {
        getConstants() {
          return {
            interfaceIdiom: 'phone',
            isTesting: true,
            osVersion: '16.0',
            systemName: 'iOS',
          };
        },
      };
    });

    expect(() => {
      require('react-native/Libraries/Utilities/Platform');
    }).not.toThrow();
  });
});
