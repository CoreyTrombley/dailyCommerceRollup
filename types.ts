export type DailyRollup = {
  runId: string
  orgId: string
  date: string // YYYY-MM-DD derived from run.generatedAt in org.timeZone (assume it's already local)
  currency: string // org.defaultCurrency

  customers: Array<{
    customerId: string
    fullName: string
    primaryEmail: string | null
    tags: string[]
    shippingRegion: string | null // region of their most recently used shipping address
    lifetime: {
      orderCount: number
      grossRevenueCents: number // sum of (qty*unitPrice) across all line items
      discountCents: number // sum of lineItem discounts
      shippingCents: number // sum shipping.cost
      netPaidCents: number // sum payments.amount
    }
    lastOrder: {
      orderId: string
      placedAt: string
      status: string
      channel: string
      itemCount: number // sum quantities
      trackingStatus: string | null // latest tracking.events[].status OR null
    }
  }>

  orders: Array<{
    orderId: string
    customerId: string
    placedAt: string
    status: string
    channel: string

    totals: {
      itemSubtotalCents: number
      discountCents: number
      shippingCents: number
      paidCents: number
      processorFeesCents: number
      platformFeesCents: number
    }

    fulfillment: {
      carrier: string | null
      trackingNumber: string | null
      latestEvent: { ts: string; status: string; location: string } | null
    }

    issues: {
      hasTicket: boolean
      ticketCount: number
      categories: string[] // unique categories
      lastTicketAt: string | null
    }

    items: Array<{
      sku: string
      quantity: number
      unitPriceCents: number
      extendedCents: number
      productType: string | null // from catalog.skus[sku].type
      stone: string | null // from catalog if present
      metal: string | null // from catalog if present
      discountCents: number
    }>
  }>

  metrics: {
    orderCount: number
    customerCount: number
    revenue: {
      grossCents: number
      discountCents: number
      shippingCents: number
      paidCents: number
      feesCents: number // processor + platform
    }
    byChannel: Record<string, { orderCount: number; paidCents: number }>
    bySku: Record<string, { quantity: number; grossCents: number; discountCents: number }>
    support: {
      ticketCount: number
      ticketsByCategory: Record<string, number>
    }
  }
}
