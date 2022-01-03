import React from 'react';
import PropTypes from 'prop-types';
import {HiExternalLink} from 'react-icons/hi';

const ExternalLinkRenderer = (props) => (
  <span>
    {props.children} <HiExternalLink />
  </span>
);

ExternalLinkRenderer.propTypes = {
  children: PropTypes.node.isRequired,
};

export default ExternalLinkRenderer;
