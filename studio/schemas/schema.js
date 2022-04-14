// First, we must import the schema creator
import createSchema from 'part:@sanity/base/schema-creator';

// Then import schema types from any plugins that might expose them
import schemaTypes from 'all:part:@sanity/base/schema-type';
import author from './author';
import category from './category';
import portableText from './objects/portableText';
import simplePortableText from './objects/simplePortableText';
import post from './post';
import siteSettings from './settings/siteSettings';
import page from './page';
import route from './settings/route';
import project from './project';
import figure from './objects/figure';
import embedHTML from './objects/embedHTML';
import hero from './objects/hero';
import cta from './objects/cta';
import imageSection from './objects/imageSection';
import textSection from './objects/textSection';
import guide from './guide';
import solution from './solution';
import featureItem from './objects/featureItem';
import featureSection from './objects/featureSection';

// Then we give our schema to the builder and provide the result to Sanity
export default createSchema({
  // We name our schema
  name: 'default',
  // Then proceed to concatenate our document type
  // to the ones provided by any plugins that are installed
  types: schemaTypes.concat([
    /* Your types here! */
    author,
    category,
    post,
    project,
    page,
    guide,
    solution,
    //objects
    portableText,
    simplePortableText,
    figure,
    embedHTML,
    hero,
    cta,
    imageSection,
    textSection,
    featureItem,
    featureSection,
    //settings
    siteSettings,
    route,
  ]),
});
