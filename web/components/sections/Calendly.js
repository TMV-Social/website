import {PopupModal} from 'react-calendly';
import React from 'react';

export default class CalendlyButton extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      isOpen: false,
    };
  }

  render() {
    return (
      <div>
        <button
          className="inline-flex items-center justify-center px-5 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700"
          onClick={() => this.setState({isOpen: true})}
        >
          Request Meeting
        </button>
        {typeof window !== 'undefined' && (
          <PopupModal
            url="https://calendly.com/tmvsocial/discovery"
            pageSettings={this.props.pageSettings}
            utm={this.props.utm}
            prefill={this.props.prefill}
            onModalClose={() => this.setState({isOpen: false})}
            open={this.state.isOpen}
            /*
             * react-calendly uses React's Portal feature (https://reactjs.org/docs/portals.html) to render the popup modal. As a result, you'll need to
             * specify the rootElement property to ensure that the modal is inserted into the correct domNode.
             */
            rootElement={document.getElementById('__next')}
          />
        )}
      </div>
    );
  }
}
