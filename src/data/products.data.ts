export const ProductsTestData = {
  urls: {
    productsCatalog: '/qashop/products',
    validFilterQuery: '/qashop/products?category=electronics&q=pro',
    tamperedQuery: '/qashop/products?category=INVALID_CAT&page=-5&sort=unknown',
  },

  search: {
    validPartial: 'Wireless',
    validCaseLower: 'pro',
    validCaseUpper: 'PRO',
    nonExistent: 'zzxq9981nonexistent',
    whitespacePadded: '   Mouse   ',
    whitespaceOnly: '     ',
    overflow1000Chars: 'A'.repeat(1000),
    securityPayloads: [
      "<script>alert('XSS')</script>",
      "' OR 1=1 --",
      '" onmouseover="alert(1)',
      '!@#$%^&*()_+~`|}{[]:;?><,./-=',
    ],
  },

  filters: {
    validCategory: 'Electronics',
    nonIntersectingCategory: 'Books',
    nonIntersectingSearch: 'Mechanical Keyboard',
  },

  cart: {
    validQuantities: [1, 2, 5],
    invalidQuantities: ['0', '-1', '-99'],
    rapidClickCount: 5,
  },

  mocks: {
    singleProductPayload: [
      {
        id: 101,
        title: 'Solo QA Mechanical Keyboard',
        category: 'Electronics',
        price: 89.99,
        rating: 4.9,
        stock: 5,
        image: 'https://via.placeholder.com/300',
        description: 'Single-item mock feed verification product.',
      },
    ],
  },
} as const;
