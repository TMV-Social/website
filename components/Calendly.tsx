import React, { Component } from 'react'
import { PopupModal } from 'react-calendly'

export interface CalendlyButtonProps {
  className?: string
  buttontext?: string
  url?: string
  pageSettings?: any
  utm?: any
  prefill?: any
}

export interface CalendlyButtonState {
  isOpen: boolean
}

export default class CalendlyButton extends Component<
  CalendlyButtonProps,
  CalendlyButtonState
> {
  constructor(props: CalendlyButtonProps) {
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
            url={this.props.url}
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
