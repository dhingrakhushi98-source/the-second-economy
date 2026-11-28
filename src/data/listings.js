export const categories = [
  'All resources',
  'Textile & fabric',
  'Wood & furniture',
  'Paper & packaging',
  'Construction materials',
  'Industrial by-products',
  'Food-safe packaging',
  'Reusable equipment',
];

export const listings = [
  {
    id: 'fabric-rolls', name: 'Deadstock cotton canvas', category: 'Textile & fabric',
    quantity: '240 metres', location: 'Leeds, UK', condition: 'Excellent', price: '£2.40 / m',
    seller: 'North Loom Textiles', initials: 'NL', verified: true,
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=900&q=85',
    description: 'Heavyweight natural cotton canvas, left over from a completed production run. Stored indoors and ready to ship.',
  },
  {
    id: 'reclaimed-oak', name: 'Reclaimed oak offcuts', category: 'Wood & furniture',
    quantity: '36 boards', location: 'Bristol, UK', condition: 'Very good', price: 'Free',
    seller: 'Common Ground Workshop', initials: 'CG', verified: true,
    image: 'https://images.unsplash.com/photo-1513467655676-561b7d489a88?auto=format&fit=crop&w=900&q=85',
    description: 'Clean oak offcuts from furniture making. A mix of lengths and widths, ideal for small-batch projects.',
  },
  {
    id: 'paper-stock', name: 'Uncoated paper stock', category: 'Paper & packaging',
    quantity: '18 boxes', location: 'Manchester, UK', condition: 'New, unused', price: '£45 / box',
    seller: 'Form & Field Print', initials: 'FF', verified: true,
    image: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&w=900&q=85',
    description: 'FSC-certified uncoated stock, 250gsm. Surplus from a print run; boxed and palletised for collection.',
  },
  {
    id: 'brick-pavers', name: 'Clay brick pavers', category: 'Construction materials',
    quantity: '1,200 units', location: 'Birmingham, UK', condition: 'Excellent', price: '£0.38 / unit',
    seller: 'Rebuild Materials Co.', initials: 'RM', verified: true,
    image: 'https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=900&q=85',
    description: 'Unused reclaimed clay pavers from a site over-order. Consistent colour batch, ready for collection.',
  },
  {
    id: 'glass-jars', name: 'Food-safe glass jars', category: 'Food-safe packaging',
    quantity: '600 jars', location: 'Bristol, UK', condition: 'New, unused', price: '£0.22 / jar',
    seller: 'Good Batch Foods', initials: 'GB', verified: true,
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=900&q=85',
    description: 'Clear 250ml screw-top jars. New, sterilised stock in original cartons; lids included.',
  },
  {
    id: 'pallet-racking', name: 'Warehouse pallet racking', category: 'Reusable equipment',
    quantity: '12 bays', location: 'Sheffield, UK', condition: 'Good', price: '£180 / bay',
    seller: 'Forge Industrial', initials: 'FI', verified: false,
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=900&q=85',
    description: 'Well-maintained adjustable racking, dismantled and labelled. Buyer to arrange transport.',
  },
];
