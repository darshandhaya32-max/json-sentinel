export const sampleLeft = `{
  "id": 42,
  "name": "Order #1042",
  "status": "pending",
  "updatedAt": "2026-12-01T10:00:00Z",
  "customer": { "name": "Asha", "email": "asha@example.com", "phone": "98450 11223" },
  "items": [
    { "sku": "BK-101", "qty": 1, "price": 499 },
    { "sku": "PN-220", "qty": 2, "price": 40 }
  ]
}`

export const sampleRight = `{
  "id": 42,
  "name": "Order #1042",
  "status": "shipped",
  "updatedAt": "2026-12-03T08:30:00Z",
  "customer": { "name": "Asha", "email": "asha.r@example.com" },
  "items": [
    { "sku": "BK-101", "qty": 1, "price": 449 },
    { "sku": "PN-220", "qty": 2, "price": 40 },
    { "sku": "NB-310", "qty": 1, "price": 120 }
  ],
  "trackingId": "TRK-88921"
}`
