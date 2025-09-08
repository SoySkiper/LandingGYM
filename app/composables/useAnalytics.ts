export const useAnalytics = () => {
  const trackEvent = (eventName: string, parameters: Record<string, any> = {}) => {
    // Google Analytics 4
    if (typeof window !== 'undefined' && 'gtag' in window) {
      const gtag = (window as any).gtag
      gtag('event', eventName, parameters)
    }

    // Facebook Pixel
    if (typeof window !== 'undefined' && 'fbq' in window) {
      const fbq = (window as any).fbq
      fbq('track', eventName, parameters)
    }

    // Console log for development
    if (import.meta.dev) {
      console.log('Analytics Event:', eventName, parameters)
    }
  }

  const trackConversion = (value: number = 0, currency: string = 'MXN') => {
    trackEvent('conversion', {
      value,
      currency,
      send_to: 'AW-XXXXXXXXX/XXXXXXXXX' // Replace with actual conversion ID
    })
  }

  const trackFormSubmission = (formType: string) => {
    trackEvent('form_submit', {
      form_type: formType,
      engagement_time_msec: Date.now()
    })
  }

  const trackPageView = (pageName: string) => {
    trackEvent('page_view', {
      page_title: pageName,
      page_location: window.location.href
    })
  }

  return {
    trackEvent,
    trackConversion,
    trackFormSubmission,
    trackPageView
  }
}
