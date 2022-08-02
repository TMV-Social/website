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
            url="https://calendly.com/codytucker/quick-chat"
            pageSettings={this.props.pageSettings}
            utm={this.props.utm}
            prefill={this.props.prefill}
            onModalClose={() => this.setState({isOpen: false})}
            open={this.state.isOpen}
            rootElement={document.getElementById('__next')}
          />
        )}
      </div>
    );
  }
}
