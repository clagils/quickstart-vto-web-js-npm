import '@vitraun/webar'
import { subscribeVitraunVTOEvents } from '@vitraun/webar'
import { handleVitraunCartEvent } from './cart/handle-vitraun-cart-event'
import { getVitraunConfig } from './config/vitraun-config'

const renderWidget = (): HTMLElement => {
  const config = getVitraunConfig()
  const widget = document.createElement('vitraun-vto')
  widget.setAttribute('merchant-id', config.merchantId)
  widget.setAttribute('widget-id', config.widgetId)
  widget.setAttribute('lang', config.lang)
  widget.setAttribute('platform', 'web')
  widget.setAttribute('basket-opens-in', 'event')
  widget.setAttribute('checkout-opens-in', 'event')
  widget.setAttribute('currency-symbol', config.currencySymbol)
  if (config.env) widget.setAttribute('env', config.env)
  if (config.apiPort) widget.setAttribute('api-port', config.apiPort)
  if (config.appPort) widget.setAttribute('app-port', config.appPort)
  if (config.isolatedSku) widget.setAttribute('isolated-sku', config.isolatedSku)
  return widget
}

const handleOpenTryOn = async (): Promise<void> => {
  const widget = document.querySelector('vitraun-vto') as HTMLElement & {
    open?: () => Promise<void>
  }
  if (!widget?.open) {
    console.error('Vitraun widget not found')
    return
  }
  try {
    await widget.open()
  } catch (error) {
    console.error('Failed to open try-on:', error)
  }
}

const handleOpenKeyDown = (event: KeyboardEvent): void => {
  if (event.key !== 'Enter' && event.key !== ' ') return
  event.preventDefault()
  void handleOpenTryOn()
}

const mountApp = (): void => {
  const root = document.getElementById('app')
  if (!root) return
  const widget = renderWidget()
  const button = document.createElement('button')
  button.type = 'button'
  button.className = 'try-on-button'
  button.textContent = 'Try on'
  button.setAttribute('aria-label', 'Open virtual try-on')
  button.tabIndex = 0
  button.addEventListener('click', () => {
    void handleOpenTryOn()
  })
  button.addEventListener('keydown', handleOpenKeyDown)
  root.appendChild(widget)
  root.appendChild(button)
  subscribeVitraunVTOEvents(widget, (entry) => {
    void handleVitraunCartEvent(entry.type, entry.detail)
  })
}

mountApp()
