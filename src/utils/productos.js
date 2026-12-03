const PRODUCTOS_NO_ALIMENTARIOS = new Set([
  'Cat Food',
  'Dog Food',
  'Tissue Paper Box',
]);

const PRODUCTOS_FRESCOS = new Set([
  'Apple',
  'Cucumber',
  'Green Bell Pepper',
  'Green Chili Pepper',
  'Kiwi',
  'Lemon',
  'Mulberry',
  'Potatoes',
  'Red Onions',
  'Strawberry',
]);

export function esProductoDeAbarrotes(producto) {
  return (
    producto.category === 'groceries' &&
    !PRODUCTOS_NO_ALIMENTARIOS.has(producto.title)
  );
}

export function esProductoFresco(producto) {
  return PRODUCTOS_FRESCOS.has(producto.title);
}
