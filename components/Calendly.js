import React from 'react'
import { PopupModal } from 'react-calendly'

export default class CalendlyButton extends React.Component {
  constructor(props) {
    super(props)

    this.state = {
      isOpen: false,
    }
  }

  render() {
    return (
      <>
        <button
          className={this.props.className}
          data-buttontext={this.props.buttontext}
          onClick={() => this.setState({ isOpen: true })}
        >
          {this.props.buttontext}
        </button>
        {typeof window !== 'undefined' && (
          <PopupModal
            url="https://calendly.com/codytucker/quick-chat"
            pageSettings={this.props.pageSettings}
            utm={this.props.utm}
            prefill={this.props.prefill}
            onModalClose={() => this.setState({ isOpen: false })}
            open={this.state.isOpen}
            rootElement={document.getElementById('__next')}
          />
        )}
      </>
    )
  }
}
