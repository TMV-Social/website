import {
  createImageUrlBuilder,
  createPortableTextComponent,
  createPreviewSubscriptionHook,
  createCurrentUserHook,
} from 'next-sanity';
import {sanityConfig} from './config';

export const imageBuilder = createImageUrlBuilder(sanityConfig);

export const urlForImage = (source) => imageBuilder.image(source).auto('format').fit('max');

// Set up Portable Text serialization
export const PortableText = createPortableTextComponent({
  ...sanityConfig,
  // Serializers passed to @sanity/block-content-to-react
  // (https://github.com/sanity-io/block-content-to-react)
  serializers: {
    container: ({children}) => children,
  },
});

export const usePreviewSubscription = createPreviewSubscriptionHook(sanityConfig);

// Helper function for using the current logged in user account
export const useCurrentUser = createCurrentUserHook(sanityConfig);
